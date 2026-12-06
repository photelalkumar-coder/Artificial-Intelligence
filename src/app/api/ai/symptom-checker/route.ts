import { NextResponse } from 'next/server';
import { z } from 'zod';
import { callServerAIJson } from '@/lib/server/ai';

const schema = z.object({
  symptoms: z.array(z.string().trim().min(1)).min(1, 'Please select or enter at least one symptom.'),
  duration: z.string().trim().min(1).max(60),
  severity: z.enum(['mild', 'moderate', 'severe']),
  age: z.coerce.number().int().min(1).max(120).optional(),
  sex: z.string().trim().max(30).optional(),
  notes: z.string().trim().max(500).optional(),
  language: z.enum(['en', 'hi']).default('en'),
});

interface SymptomAIResponse {
  urgencyLevel: 'Routine Self-Care' | 'Schedule Doctor Visit' | 'Prompt Medical Attention';
  summary: string;
  possibleCauses: {
    name: string;
    likelihood: 'Common Possibility' | 'Consider Discussing' | 'Less Common';
    explanation: string;
  }[];
  nextSteps: string[];
  redFlags: string[];
  questionsForDoctor: string[];
}

function buildDemoSymptomAnalysis(input: z.infer<typeof schema>): SymptomAIResponse {
  const joined = `${input.symptoms.join(' ')} ${input.notes || ''}`.toLowerCase();
  const hasEmergencyKeyword =
    joined.includes('chest pain') ||
    joined.includes('shortness of breath') ||
    joined.includes('fainting') ||
    joined.includes('slurred speech') ||
    joined.includes('सीने में दर्द');

  const isSevere = input.severity === 'severe' || hasEmergencyKeyword;

  const causes: SymptomAIResponse['possibleCauses'] = [];

  if (joined.includes('fever') || joined.includes('cough') || joined.includes('sore throat') || joined.includes('fatigue')) {
    causes.push({
      name: 'Upper Respiratory Viral Infection (Common Cold / Flu-like Illness)',
      likelihood: 'Common Possibility',
      explanation:
        'Viral respiratory infections frequently cause fever, fatigue, throat irritation, or cough lasting several days.',
    });
  }
  if (joined.includes('headache') || joined.includes('dizziness') || joined.includes('fatigue')) {
    causes.push({
      name: 'Dehydration, Tension Headache, or Sleep Deficit',
      likelihood: 'Common Possibility',
      explanation:
        'Insufficient fluid intake, eye strain, stress, or disrupted sleep commonly present with headache and low energy.',
    });
  }
  if (joined.includes('nausea') || joined.includes('stomach') || joined.includes('abdominal')) {
    causes.push({
      name: 'Mild Gastritis or Digestive Sensitivity',
      likelihood: 'Consider Discussing',
      explanation:
        'Temporary stomach irritation from dietary triggers or viral gastroenteritis can cause nausea or abdominal discomfort.',
    });
  }
  if (causes.length === 0) {
    causes.push(
      {
        name: 'Non-Specific Inflammatory or Viral Response',
        likelihood: 'Common Possibility',
        explanation:
          'Many overlapping everyday conditions trigger general discomfort while the immune system responds.',
      },
      {
        name: 'Lifestyle, Hydration, or Stress-Related Strain',
        likelihood: 'Consider Discussing',
        explanation:
          'Physical exertion, poor sleep quality, or environmental allergies can amplify localized symptoms.',
      }
    );
  }

  if (hasEmergencyKeyword) {
    causes.unshift({
      name: 'Cardiopulmonary or Acute Systemic Cause Requiring Clinical Evaluation',
      likelihood: 'Consider Discussing',
      explanation:
        'Symptoms involving chest discomfort or breathing difficulty must always be evaluated promptly by a clinician.',
    });
  }

  return {
    urgencyLevel: isSevere
      ? 'Prompt Medical Attention'
      : input.severity === 'moderate'
        ? 'Schedule Doctor Visit'
        : 'Routine Self-Care',
    summary: isSevere
      ? 'Because severe or high-priority symptoms were reported, an educational tool cannot evaluate acute risk safely — seek prompt in-person medical evaluation.'
      : `Based on your reported ${input.symptoms.join(', ')} (${input.severity}, ${input.duration}), here is general educational context to help prepare for a healthcare conversation.`,
    possibleCauses: causes.slice(0, 3),
    nextSteps: [
      'Monitor symptom intensity, temperature, and hydration over the next 24–48 hours.',
      'Rest adequately and avoid self-medicating with unprescribed antibiotics or overlapping pain relievers.',
      'Book an appointment with a licensed primary care clinician if symptoms persist or worsen.',
    ],
    redFlags: [
      'Chest pain, pressure, or tightness radiating to arm, neck, or jaw',
      'Difficulty breathing, persistent high fever (> 103°F / 39.4°C), or confusion',
      'Sudden weakness, numbness, severe headache, or inability to keep fluids down',
    ],
    questionsForDoctor: [
      'Could my symptom duration and pattern point to a specific test I should take?',
      'Which warning signs should prompt an urgent follow-up?',
      'Are there safe supportive measures while waiting for symptoms to resolve?',
    ],
  };
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid symptom input.' },
        { status: 400 }
      );
    }

    const input = parsed.data;
    const systemPrompt = `You are a careful healthcare education assistant. Never diagnose, prescribe, or claim certainty. Return strict JSON with keys:
- urgencyLevel: one of "Routine Self-Care" | "Schedule Doctor Visit" | "Prompt Medical Attention"
- summary: concise plain-language educational overview
- possibleCauses: array of 2-3 objects { name, likelihood ("Common Possibility"|"Consider Discussing"|"Less Common"), explanation }
- nextSteps: array of 3 practical safe next steps
- redFlags: array of 3 emergency warning signs
- questionsForDoctor: array of 3 helpful questions for a physician visit
Respond in ${input.language === 'hi' ? 'Hindi (Devanagari)' : 'English'}.`;

    const aiResult = await callServerAIJson<SymptomAIResponse>({
      systemPrompt,
      userPrompt: JSON.stringify(input),
    });

    if (aiResult) {
      return NextResponse.json({
        mode: 'live-ai',
        provider: aiResult.provider,
        result: aiResult.data,
        disclaimer:
          'Educational information only. Not a medical diagnosis. Consult a licensed physician for clinical advice.',
      });
    }

    return NextResponse.json({
      mode: 'demo',
      provider: 'demo',
      result: buildDemoSymptomAnalysis(input),
      disclaimer:
        'Demo Mode Educational Output: No external AI key is configured. Never treat automated suggestions as a clinical diagnosis.',
    });
  } catch {
    return NextResponse.json({ error: 'Unable to analyze symptoms right now.' }, { status: 500 });
  }
}
