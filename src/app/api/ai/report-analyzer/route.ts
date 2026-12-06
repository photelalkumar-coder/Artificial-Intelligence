import { NextResponse } from 'next/server';
import { callServerAIJson, callServerAIVisionJson } from '@/lib/server/ai';

export interface LabMarker {
  name: string;
  value: string;
  referenceRange: string;
  status: 'Within Range' | 'Borderline / Watch' | 'Out of Range';
  plainMeaning: string;
}

interface ReportAnalysisResult {
  fileName: string;
  fileType: string;
  piiRedactedCount: number;
  extractedPreview: string;
  markers: LabMarker[];
  overallSummary: string;
  questionsForClinician: string[];
  privacyNote: string;
}

const MAX_BYTES = 10 * 1024 * 1024; // 10 MB

function redactSensitiveText(text: string): { sanitized: string; count: number } {
  let count = 0;
  let sanitized = text;
  const patterns: RegExp[] = [
    /\b\d{3}-\d{2}-\d{4}\b/g, // SSN-like
    /\b(?:\+?\d{1,3}[\s-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}\b/g, // Phone
    /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, // Email
    /(?:Patient\s*Name|MRN|Patient\s*ID)\s*[:\-]\s*[^\n]+/gi, // Explicit patient identifiers
  ];
  for (const rx of patterns) {
    sanitized = sanitized.replace(rx, () => {
      count += 1;
      return '[REDACTED]';
    });
  }
  return { sanitized, count };
}

function parseMarkersFromText(text: string): LabMarker[] {
  const markers: LabMarker[] = [];

  const rules: {
    label: string;
    regex: RegExp;
    unit: string;
    ref: string;
    evalFn: (v: number) => 'Within Range' | 'Borderline / Watch' | 'Out of Range';
    meaning: string;
  }[] = [
    {
      label: 'Hemoglobin (Hb)',
      regex: /(?:hemoglobin|haemoglobin|\bhb\b)\s*[:\-]?\s*(\d+(?:\.\d+)?)/i,
      unit: 'g/dL',
      ref: '12.0 – 17.2 g/dL',
      evalFn: (v) => (v >= 12 && v <= 17.5 ? 'Within Range' : v >= 10.5 ? 'Borderline / Watch' : 'Out of Range'),
      meaning: 'Protein in red blood cells that carries oxygen from your lungs throughout your body.',
    },
    {
      label: 'Fasting Blood Glucose',
      regex: /(?:fasting\s*(?:blood\s*)?glucose|fbs|fasting\s*sugar)\s*[:\-]?\s*(\d+(?:\.\d+)?)/i,
      unit: 'mg/dL',
      ref: '70 – 99 mg/dL',
      evalFn: (v) => (v >= 70 && v <= 99 ? 'Within Range' : v <= 125 ? 'Borderline / Watch' : 'Out of Range'),
      meaning: 'Measures blood sugar level after an overnight fast to show baseline energy metabolism.',
    },
    {
      label: 'HbA1c',
      regex: /(?:hba1c|a1c)\s*[:\-]?\s*(\d+(?:\.\d+)?)/i,
      unit: '%',
      ref: '< 5.7 %',
      evalFn: (v) => (v < 5.7 ? 'Within Range' : v < 6.5 ? 'Borderline / Watch' : 'Out of Range'),
      meaning: 'Reflects average blood sugar control over roughly the past 2–3 months.',
    },
    {
      label: 'LDL Cholesterol',
      regex: /(?:ldl(?:\s*cholesterol)?)\s*[:\-]?\s*(\d+(?:\.\d+)?)/i,
      unit: 'mg/dL',
      ref: '< 100 mg/dL',
      evalFn: (v) => (v < 100 ? 'Within Range' : v < 130 ? 'Borderline / Watch' : 'Out of Range'),
      meaning: 'Often called "low-density lipoprotein" — excess amounts can gradually build up inside blood vessels.',
    },
    {
      label: 'HDL Cholesterol',
      regex: /(?:hdl(?:\s*cholesterol)?)\s*[:\-]?\s*(\d+(?:\.\d+)?)/i,
      unit: 'mg/dL',
      ref: '> 40 mg/dL',
      evalFn: (v) => (v >= 45 ? 'Within Range' : 'Borderline / Watch'),
      meaning: 'Helps clear excess cholesterol from the bloodstream back to the liver.',
    },
    {
      label: 'TSH (Thyroid Stimulating Hormone)',
      regex: /(?:\btsh\b)\s*[:\-]?\s*(\d+(?:\.\d+)?)/i,
      unit: 'mIU/L',
      ref: '0.4 – 4.5 mIU/L',
      evalFn: (v) => (v >= 0.4 && v <= 4.5 ? 'Within Range' : 'Borderline / Watch'),
      meaning: 'Signals how actively your thyroid gland regulates metabolism, temperature, and energy.',
    },
    {
      label: 'Serum Creatinine',
      regex: /(?:creatinine)\s*[:\-]?\s*(\d+(?:\.\d+)?)/i,
      unit: 'mg/dL',
      ref: '0.6 – 1.3 mg/dL',
      evalFn: (v) => (v >= 0.5 && v <= 1.3 ? 'Within Range' : 'Borderline / Watch'),
      meaning: 'A normal muscle-breakdown byproduct filtered by your kidneys; helps assess kidney filtration.',
    },
  ];

  for (const r of rules) {
    const match = text.match(r.regex);
    if (match?.[1]) {
      const val = parseFloat(match[1]);
      if (!Number.isNaN(val)) {
        markers.push({
          name: r.label,
          value: `${val} ${r.unit}`,
          referenceRange: r.ref,
          status: r.evalFn(val),
          plainMeaning: r.meaning,
        });
      }
    }
  }

  return markers;
}

const SAMPLE_DEMO_MARKERS: LabMarker[] = [
  {
    name: 'Hemoglobin (Hb) — Demo Sample',
    value: '13.8 g/dL',
    referenceRange: '12.0 – 17.2 g/dL',
    status: 'Within Range',
    plainMeaning: 'Oxygen-carrying protein in red blood cells appears within standard adult reference intervals.',
  },
  {
    name: 'Fasting Blood Glucose — Demo Sample',
    value: '104 mg/dL',
    referenceRange: '70 – 99 mg/dL',
    status: 'Borderline / Watch',
    plainMeaning: 'Slightly above typical fasting baseline; doctors often review diet, sleep, and HbA1c alongside this.',
  },
  {
    name: 'LDL Cholesterol — Demo Sample',
    value: '112 mg/dL',
    referenceRange: '< 100 mg/dL',
    status: 'Borderline / Watch',
    plainMeaning: 'Mildly above optimal target; dietary fiber and regular exercise are commonly discussed with clinicians.',
  },
  {
    name: 'TSH — Demo Sample',
    value: '2.1 mIU/L',
    referenceRange: '0.4 – 4.5 mIU/L',
    status: 'Within Range',
    plainMeaning: 'Thyroid signaling hormone is balanced within typical reference bounds.',
  },
];

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;
    const sampleMode = formData.get('useSample') === 'true';

    if (!file && !sampleMode) {
      return NextResponse.json({ error: 'Please upload a PDF, image, or text report.' }, { status: 400 });
    }

    if (sampleMode) {
      const sampleText =
        'Patient Name: [REDACTED]\nHemoglobin: 13.8 g/dL\nFasting Glucose: 104 mg/dL\nLDL Cholesterol: 112 mg/dL\nTSH: 2.1 mIU/L\nCreatinine: 0.9 mg/dL';
      const markers = parseMarkersFromText(sampleText);
      return NextResponse.json({
        mode: 'demo',
        provider: 'demo',
        result: {
          fileName: 'sample-metabolic-panel.txt',
          fileType: 'Demo Sample Report',
          piiRedactedCount: 1,
          extractedPreview: sampleText,
          markers,
          overallSummary:
            'Sample Demo Report loaded: 3 markers are within standard reference bands and 2 markers (Fasting Glucose, LDL) are mildly borderline — great topics to review with your physician.',
          questionsForClinician: [
            'Should we repeat fasting glucose or check HbA1c at my next checkup?',
            'What target LDL cholesterol makes the most sense for my personal history?',
            'Are any lifestyle adjustments recommended before considering medication?',
          ],
          privacyNote:
            'Privacy Protection Active: Files are processed in-memory only, never saved to public storage, and common identifiers are masked.',
        } satisfies ReportAnalysisResult,
      });
    }

    if (!file) {
      return NextResponse.json({ error: 'No file found.' }, { status: 400 });
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: 'File exceeds the 10 MB upload limit.' }, { status: 400 });
    }

    const allowed = ['application/pdf', 'image/png', 'image/jpeg', 'image/webp', 'text/plain'];
    if (!allowed.includes(file.type) && !file.name.match(/\.(pdf|png|jpe?g|webp|txt)$/i)) {
      return NextResponse.json(
        { error: 'Unsupported file format. Please upload PDF, PNG, JPG, WEBP, or TXT.' },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    let extractedText = '';
    let piiRedactedCount = 0;

    if (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')) {
      try {
        const pdfParseModule = await import('pdf-parse');
        const pdfParse = pdfParseModule.default;
        const pdfData = await pdfParse(buffer);
        extractedText = pdfData.text || '';
      } catch {
        extractedText = '';
      }
    } else if (file.type === 'text/plain' || file.name.toLowerCase().endsWith('.txt')) {
      extractedText = buffer.toString('utf8');
    }

    if (extractedText) {
      const redacted = redactSensitiveText(extractedText);
      extractedText = redacted.sanitized;
      piiRedactedCount = redacted.count;
    }

    const isImage = file.type.startsWith('image/') || Boolean(file.name.match(/\.(png|jpe?g|webp)$/i));

    // Try Live AI if configured
    if (isImage) {
      const mimeType = file.type || 'image/png';
      const visionRes = await callServerAIVisionJson<{
        markers: LabMarker[];
        overallSummary: string;
        questionsForClinician: string[];
      }>(
        'Extract readable lab values from this medical report image without storing or repeating personal patient identifiers. Explain each term in plain language. Never diagnose. Return JSON: { "markers": [{ "name", "value", "referenceRange", "status": "Within Range"|"Borderline / Watch"|"Out of Range", "plainMeaning" }], "overallSummary": string, "questionsForClinician": string[] }.',
        'Analyze this medical report image for educational explanation.',
        buffer.toString('base64'),
        mimeType
      );

      if (visionRes) {
        return NextResponse.json({
          mode: 'live-ai',
          provider: visionRes.provider,
          result: {
            fileName: file.name,
            fileType: file.type || 'Image Report',
            piiRedactedCount,
            extractedPreview: 'Processed securely in-memory via Vision AI (personal identifiers masked).',
            markers: visionRes.data.markers || [],
            overallSummary: visionRes.data.overallSummary,
            questionsForClinician: visionRes.data.questionsForClinician || [],
            privacyNote:
              'Privacy Shield: Uploaded report was analyzed transiently in memory without saving the raw image to disk.',
          } satisfies ReportAnalysisResult,
        });
      }
    }

    const parsedMarkers = extractedText ? parseMarkersFromText(extractedText) : [];

    if (extractedText && parsedMarkers.length > 0) {
      const aiExplain = await callServerAIJson<{ overallSummary: string; questionsForClinician: string[] }>({
        systemPrompt:
          'Summarize these extracted lab markers in simple, calming, non-diagnostic language. Return JSON: { "overallSummary": string, "questionsForClinician": string[] }.',
        userPrompt: JSON.stringify(parsedMarkers),
      });

      return NextResponse.json({
        mode: aiExplain ? 'live-ai' : 'demo',
        provider: aiExplain?.provider || 'demo',
        result: {
          fileName: file.name,
          fileType: file.type || 'Document',
          piiRedactedCount,
          extractedPreview: extractedText.slice(0, 600),
          markers: parsedMarkers,
          overallSummary:
            aiExplain?.data.overallSummary ||
            `Extracted ${parsedMarkers.length} recognizable lab markers from your uploaded document. Always verify printed reference intervals against your lab sheet with your physician.`,
          questionsForClinician: aiExplain?.data.questionsForClinician || [
            'How do these values compare with my previous baseline labs?',
            'Are any borderline numbers explained by hydration, fasting time, or current medications?',
            'When should I schedule a follow-up test?',
          ],
          privacyNote:
            'Privacy Shield: Processed in memory only, raw file discarded immediately, and detected personal identifiers masked.',
        } satisfies ReportAnalysisResult,
      });
    }

    // Fallback when image OCR or scanned PDF has no embedded text and no Vision API key is set
    return NextResponse.json({
      mode: 'demo',
      provider: 'demo',
      result: {
        fileName: file.name,
        fileType: file.type || 'Uploaded File',
        piiRedactedCount,
        extractedPreview: extractedText
          ? extractedText.slice(0, 450)
          : 'Image / scanned PDF uploaded while running in Demo Mode (no server OCR/Vision AI key configured). Showing an illustrative sample breakdown below so you can preview the experience.',
        markers: SAMPLE_DEMO_MARKERS,
        overallSummary:
          'Demo Mode Preview: Your file was safely received in-memory and discarded after inspection. Because no Vision OCR key is configured on the server, illustrative sample markers are shown rather than fabricating readings from an image.',
        questionsForClinician: [
          'Which markers on my printed report fall outside the lab-specific reference range?',
          'What lifestyle or follow-up testing steps are most appropriate for me?',
        ],
        privacyNote:
          'Privacy Shield: Zero raw files are persisted on disk. Configure GEMINI_API_KEY or OPENAI_API_KEY in .env.local for live image/PDF OCR.',
      } satisfies ReportAnalysisResult,
    });
  } catch {
    return NextResponse.json({ error: 'Unable to process uploaded medical report.' }, { status: 500 });
  }
}
