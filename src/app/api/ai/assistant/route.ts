import { NextResponse } from 'next/server';
import { z } from 'zod';
import { callServerAIJson } from '@/lib/server/ai';

const schema = z.object({
  question: z.string().trim().min(3, 'Please enter a health question.').max(1000),
  language: z.enum(['en', 'hi']).default('en'),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string(),
      })
    )
    .max(8)
    .default([]),
});

interface AssistantReply {
  answer: string;
  keyTakeaways: string[];
  questionsForDoctor: string[];
  suggestedTool?: { label: string; href: string };
}

function buildDemoReply(question: string, language: 'en' | 'hi'): AssistantReply {
  const q = question.toLowerCase();

  if (language === 'hi') {
    return {
      answer:
        'आपका स्वास्थ्य प्रश्न प्राप्त हुआ। यह एक शैक्षिक AI गाइड है (डेमो मोड) — किसी भी लक्षण, दवा या रिपोर्ट के अंतिम निर्णय के लिए कृपया लाइसेंस प्राप्त डॉक्टर से परामर्श लें। नीचे कुछ सामान्य सुरक्षित बिंदु और डॉक्टर से पूछने योग्य प्रश्न दिए गए हैं:',
      keyTakeaways: [
        'लक्षणों की शुरुआत का समय, अवधि और तीव्रता नोट करके रखें।',
        'यदि बुखार, चक्कर या रक्तचाप से जुड़ा प्रश्न है, तो 2–3 रीडिंग का रिकॉर्ड बनाएं।',
        'बिना चिकित्सकीय सलाह के नई दवा या खुराक में बदलाव न करें।',
      ],
      questionsForDoctor: [
        'मेरे लक्षणों या रिपोर्ट के आधार पर मुझे कौन-सा सामान्य टेस्ट कराना चाहिए?',
        'किन चेतावनी संकेतों पर मुझे तुरंत अस्पताल जाना चाहिए?',
      ],
      suggestedTool: q.includes('bp') || q.includes('ब्लड')
        ? { label: 'ब्लड प्रेशर चेकर खोलें', href: '/features/blood-pressure' }
        : { label: 'AI लक्षण जांचकर्ता खोलें', href: '/features/symptom-checker' },
    };
  }

  if (q.includes('bp') || q.includes('blood pressure') || q.includes('hypertension')) {
    return {
      answer:
        'Blood pressure fluctuates naturally throughout the day with stress, caffeine, hydration, and activity. Clinicians generally look at trends across multiple calm, seated readings rather than a single isolated number.',
      keyTakeaways: [
        'Sit quietly for 5 minutes with feet flat and arm supported at heart level before measuring.',
        'Repeated readings at or above 130/80 mmHg are commonly discussed during routine checkups.',
        'Seek urgent evaluation if readings exceed 180/120 mmHg or occur with chest pain or vision changes.',
      ],
      questionsForDoctor: [
        'What blood pressure target range is healthiest for my age and medical history?',
        'Would a 7-day home blood pressure log help guide our next steps?',
      ],
      suggestedTool: { label: 'Open Blood Pressure Checker', href: '/features/blood-pressure' },
    };
  }

  if (q.includes('sugar') || q.includes('glucose') || q.includes('hba1c') || q.includes('diabetes')) {
    return {
      answer:
        'Blood glucose reflects short-term fuel balance, while HbA1c reflects roughly a 2–3 month average. Clinicians interpret both together alongside fasting state, meals, sleep, and activity.',
      keyTakeaways: [
        'Fasting plasma glucose of 70–99 mg/dL is typically considered standard reference range.',
        'Balanced fiber, protein-paired meals, and post-meal walks help steady glucose excursions.',
        'Only formal lab testing interpreted by your physician confirms diabetes or prediabetes.',
      ],
      questionsForDoctor: [
        'Should I check both fasting glucose and HbA1c at my upcoming visit?',
        'What daily nutrition or movement targets fit my metabolic profile?',
      ],
      suggestedTool: { label: 'Try Diabetes Risk Assessment', href: '/features/diabetes-risk' },
    };
  }

  return {
    answer:
      'Here is structured educational context for your question. Everyday health patterns are shaped by sleep, hydration, stress, nutrition, and underlying clinical factors—so tracking timelines helps your doctor give personalized advice.',
    keyTakeaways: [
      'Write down when any symptom began, what improves it, and what worsens it.',
      'Bring current medications, supplements, and recent lab reports to your appointment.',
      'Never delay urgent care if severe pain, breathing difficulty, or sudden neurological changes occur.',
    ],
    questionsForDoctor: [
      'What are the most likely everyday explanations versus conditions we should rule out?',
      'Which follow-up tests or warning signs should I watch over the next week?',
    ],
    suggestedTool: { label: 'Launch AI Symptom Checker', href: '/features/symptom-checker' },
  };
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid question.' },
        { status: 400 }
      );
    }

    const { question, language, history } = parsed.data;
    const systemPrompt = `You are a calm, safety-conscious Healthcare Education Copilot. Never diagnose, prescribe, or give dosing orders. Always encourage licensed physician consultation for personal decisions.
Return strict JSON: { "answer": string, "keyTakeaways": string[] (3 items), "questionsForDoctor": string[] (2 items) }.
Respond in ${language === 'hi' ? 'Hindi (Devanagari)' : 'English'}.`;

    const aiRes = await callServerAIJson<AssistantReply>({
      systemPrompt,
      userPrompt: JSON.stringify({ history: history.slice(-4), question }),
    });

    if (aiRes) {
      return NextResponse.json({
        mode: 'live-ai',
        provider: aiRes.provider,
        result: aiRes.data,
      });
    }

    return NextResponse.json({
      mode: 'demo',
      provider: 'demo',
      result: buildDemoReply(question, language),
    });
  } catch {
    return NextResponse.json({ error: 'Unable to answer question right now.' }, { status: 500 });
  }
}
