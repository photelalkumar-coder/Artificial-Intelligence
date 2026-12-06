import { NextResponse } from 'next/server';
import { z } from 'zod';
import { callServerAIJson } from '@/lib/server/ai';

const schema = z.object({
  age: z.coerce.number().int().min(18).max(110),
  heightCm: z.coerce.number().min(100).max(240),
  weightKg: z.coerce.number().min(30).max(250),
  familyHistory: z.enum(['none', 'extended', 'immediate']),
  physicalActivity: z.enum(['high', 'moderate', 'low']),
  highBpHistory: z.boolean(),
  highGlucoseHistory: z.boolean(),
  dietQuality: z.enum(['balanced', 'mixed', 'high-sugar']),
  thirstOrFatigue: z.boolean(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Please complete all questionnaire fields accurately.' }, { status: 400 });
    }

    const d = parsed.data;
    const heightM = d.heightCm / 100;
    const bmi = Number((d.weightKg / (heightM * heightM)).toFixed(1));

    let points = 0;
    const factors: { factor: string; impact: number; note: string }[] = [];

    const agePts = d.age >= 60 ? 3 : d.age >= 45 ? 2 : d.age >= 35 ? 1 : 0;
    points += agePts;
    factors.push({ factor: 'Age Profile', impact: agePts, note: `Age ${d.age}` });

    const bmiPts = bmi >= 30 ? 3 : bmi >= 25 ? 2 : 0;
    points += bmiPts;
    factors.push({ factor: 'Body Mass Index (BMI)', impact: bmiPts, note: `BMI ${bmi} kg/m²` });

    const famPts = d.familyHistory === 'immediate' ? 2 : d.familyHistory === 'extended' ? 1 : 0;
    points += famPts;
    factors.push({ factor: 'Family History', impact: famPts, note: d.familyHistory });

    const actPts = d.physicalActivity === 'low' ? 2 : d.physicalActivity === 'moderate' ? 1 : 0;
    points += actPts;
    factors.push({ factor: 'Physical Activity', impact: actPts, note: d.physicalActivity });

    const historyPts = (d.highBpHistory ? 1 : 0) + (d.highGlucoseHistory ? 2 : 0);
    points += historyPts;
    factors.push({ factor: 'Metabolic History', impact: historyPts, note: d.highGlucoseHistory ? 'Prior elevated glucose' : 'None reported' });

    const dietPts = d.dietQuality === 'high-sugar' ? 2 : d.dietQuality === 'mixed' ? 1 : 0;
    points += dietPts;
    factors.push({ factor: 'Dietary Pattern', impact: dietPts, note: d.dietQuality });

    const maxScore = 15;
    let riskCategory: 'Low Educational Risk' | 'Moderate Educational Risk' | 'Elevated Educational Risk' = 'Low Educational Risk';
    let status: 'low' | 'moderate' | 'elevated' = 'low';

    if (points >= 9) {
      riskCategory = 'Elevated Educational Risk';
      status = 'elevated';
    } else if (points >= 5) {
      riskCategory = 'Moderate Educational Risk';
      status = 'moderate';
    }

    let summary = `Your educational screening score is ${points}/${maxScore} (BMI ${bmi}), placing your responses in the ${riskCategory} band. This is a lifestyle awareness tool and NOT a diabetes diagnosis.`;
    let recommendations = [
      'Discuss routine HbA1c and fasting blood glucose testing during an annual primary care visit.',
      'Aim for 30 minutes of brisk walking or resistance movement at least 5 days per week.',
      'Prioritize high-fiber vegetables, whole grains, and water over refined sugary beverages.',
    ];

    const aiResult = await callServerAIJson<{ summary: string; recommendations: string[] }>({
      systemPrompt:
        'Provide an empathetic, educational non-diagnostic summary of a diabetes risk screening score. Never diagnose. Return JSON: { "summary": string, "recommendations": string[] (3 items) }.',
      userPrompt: JSON.stringify({ points, maxScore, bmi, riskCategory, factors }),
    });

    if (aiResult) {
      summary = aiResult.data.summary || summary;
      if (aiResult.data.recommendations?.length) recommendations = aiResult.data.recommendations;
    }

    return NextResponse.json({
      mode: aiResult ? 'live-ai' : 'demo',
      provider: aiResult?.provider || 'demo',
      result: {
        score: points,
        maxScore,
        bmi,
        riskCategory,
        status,
        summary,
        factors,
        recommendations,
        nonDiagnosisNotice:
          'This educational screening estimates general risk factors only. Only laboratory blood tests (such as HbA1c or Fasting Plasma Glucose) interpreted by a licensed clinician can diagnose diabetes.',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Unable to calculate diabetes risk assessment.' }, { status: 500 });
  }
}
