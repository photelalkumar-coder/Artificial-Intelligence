import { NextResponse } from 'next/server';
import { z } from 'zod';
import { callServerAIJson } from '@/lib/server/ai';

const schema = z.object({
  age: z.coerce.number().int().min(18).max(110),
  systolicBp: z.coerce.number().min(80).max(240),
  cholesterolKnown: z.enum(['optimal', 'borderline', 'high', 'unknown']),
  smokingStatus: z.enum(['never', 'former', 'current']),
  exerciseMinutesPerWeek: z.coerce.number().min(0).max(1000),
  stressLevel: z.enum(['low', 'moderate', 'high']),
  familyHeartHistory: z.boolean(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Please check your cardiovascular inputs.' }, { status: 400 });
    }

    const d = parsed.data;
    let riskPoints = 0;

    const ageScore = d.age >= 60 ? 25 : d.age >= 45 ? 16 : 8;
    const bpScore = d.systolicBp >= 140 ? 24 : d.systolicBp >= 130 ? 15 : 6;
    const cholScore = d.cholesterolKnown === 'high' ? 20 : d.cholesterolKnown === 'borderline' ? 12 : d.cholesterolKnown === 'unknown' ? 10 : 5;
    const smokeScore = d.smokingStatus === 'current' ? 22 : d.smokingStatus === 'former' ? 9 : 2;
    const activityScore = d.exerciseMinutesPerWeek < 60 ? 15 : d.exerciseMinutesPerWeek < 150 ? 8 : 2;
    const stressScore = d.stressLevel === 'high' ? 10 : d.stressLevel === 'moderate' ? 5 : 2;
    const familyScore = d.familyHeartHistory ? 10 : 0;

    riskPoints = Math.min(100, ageScore + bpScore + cholScore + smokeScore + activityScore + stressScore + familyScore - 15);
    riskPoints = Math.max(8, riskPoints);

    const status: 'low' | 'moderate' | 'elevated' =
      riskPoints >= 60 ? 'elevated' : riskPoints >= 35 ? 'moderate' : 'low';
    const category =
      status === 'elevated'
        ? 'Higher Educational Attention Tier'
        : status === 'moderate'
          ? 'Moderate Educational Wellness Tier'
          : 'Favorable Educational Wellness Tier';

    const factorBreakdown = [
      { name: 'Blood Pressure', score: bpScore },
      { name: 'Lipids Awareness', score: cholScore },
      { name: 'Tobacco Exposure', score: smokeScore },
      { name: 'Activity Deficit', score: activityScore },
      { name: 'Stress Load', score: stressScore },
    ];

    let explanation = `Your educational cardiovascular wellness index is ${riskPoints}/100 (${category}). This reflects modifiable habits alongside blood pressure and family context — it is strictly educational.`;
    let nextSteps = [
      'Review a fasting lipid panel and blood pressure trend with your primary care clinician.',
      'Build up toward 150+ minutes of moderate aerobic activity per week as cleared by your doctor.',
      'Adopt heart-healthy meals rich in soluble fiber, omega-3s, leafy greens, and low sodium.',
    ];

    const aiResult = await callServerAIJson<{ explanation: string; nextSteps: string[] }>({
      systemPrompt:
        'Provide an educational, non-diagnostic heart wellness explanation and 3 actionable next steps. Return JSON: { "explanation": string, "nextSteps": string[] }.',
      userPrompt: JSON.stringify({ ...d, riskPoints, category }),
    });

    if (aiResult) {
      explanation = aiResult.data.explanation || explanation;
      if (aiResult.data.nextSteps?.length) nextSteps = aiResult.data.nextSteps;
    }

    return NextResponse.json({
      mode: aiResult ? 'live-ai' : 'demo',
      provider: aiResult?.provider || 'demo',
      result: {
        educationalScore: riskPoints,
        category,
        status,
        explanation,
        factorBreakdown,
        nextSteps,
      },
    });
  } catch {
    return NextResponse.json({ error: 'Unable to compute heart health assessment.' }, { status: 500 });
  }
}
