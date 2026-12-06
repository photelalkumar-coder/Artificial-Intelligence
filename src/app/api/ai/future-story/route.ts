import { NextResponse } from 'next/server';
import { z } from 'zod';
import { callServerAIJson } from '@/lib/server/ai';

const schema = z.object({
  exerciseDays: z.coerce.number().min(0).max(7),
  sleepHours: z.coerce.number().min(3).max(12),
  dietScore: z.coerce.number().min(1).max(10),
  stressLevel: z.coerce.number().min(1).max(10),
  tobaccoFree: z.boolean(),
  hydrationLiters: z.coerce.number().min(0.5).max(6),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid lifestyle parameters.' }, { status: 400 });
    }

    const d = parsed.data;
    const habitIndex = Math.round(
      ((d.exerciseDays / 7) * 28 +
        (Math.min(8, Math.max(4, d.sleepHours)) / 8) * 20 +
        (d.dietScore / 10) * 24 +
        ((11 - d.stressLevel) / 10) * 14 +
        (d.tobaccoFree ? 10 : 0) +
        (Math.min(3, d.hydrationLiters) / 3) * 4)
    );

    const clamp = (n: number) => Math.max(25, Math.min(96, Math.round(n)));

    const projection = [
      {
        horizon: 'Today',
        currentPath: clamp(habitIndex),
        improvedHabits: clamp(habitIndex + 2),
        unmanagedStrain: clamp(habitIndex - 4),
      },
      {
        horizon: 'Year 1',
        currentPath: clamp(habitIndex + (habitIndex >= 65 ? 3 : -4)),
        improvedHabits: clamp(habitIndex + 10),
        unmanagedStrain: clamp(habitIndex - 11),
      },
      {
        horizon: 'Year 5',
        currentPath: clamp(habitIndex + (habitIndex >= 68 ? 5 : -9)),
        improvedHabits: clamp(habitIndex + 16),
        unmanagedStrain: clamp(habitIndex - 20),
      },
      {
        horizon: 'Year 10',
        currentPath: clamp(habitIndex + (habitIndex >= 70 ? 6 : -14)),
        improvedHabits: clamp(habitIndex + 20),
        unmanagedStrain: clamp(habitIndex - 28),
      },
    ];

    let chapters = [
      {
        stage: 'Year 1 — Metabolic & Energy Foundation',
        insight:
          d.exerciseDays >= 4 && d.sleepHours >= 7
            ? 'Consistent movement and restorative sleep support steadier daily energy, insulin sensitivity, and blood pressure resilience.'
            : 'Small shifts—adding two 25-minute walks and regular sleep timing—can meaningfully reduce afternoon fatigue within months.',
      },
      {
        stage: 'Year 5 — Cardiovascular & Stress Resilience',
        insight:
          d.tobaccoFree && d.dietScore >= 7
            ? 'Whole-food nutrition and staying tobacco-free help preserve arterial flexibility and healthy lipid balance.'
            : 'Elevated stress or ultra-processed diets can gradually nudge blood pressure and cholesterol upward over several years.',
      },
      {
        stage: 'Year 10 — Healthy Longevity Trajectory',
        insight:
          'Longitudinal population studies consistently show that everyday habits compound—though genetics, environment, and clinical screenings also play major roles.',
      },
    ];

    const aiResult = await callServerAIJson<{ chapters: { stage: string; insight: string }[] }>({
      systemPrompt:
        'Create 3 educational, encouraging timeline story chapters (Year 1, Year 5, Year 10) illustrating how lifestyle choices generally influence wellness without predicting any individual disease with certainty. Return JSON: { "chapters": [{ "stage": string, "insight": string }] }.',
      userPrompt: JSON.stringify({ ...d, habitIndex }),
    });

    if (aiResult?.data?.chapters?.length) {
      chapters = aiResult.data.chapters;
    }

    return NextResponse.json({
      mode: aiResult ? 'live-ai' : 'demo',
      provider: aiResult?.provider || 'demo',
      result: {
        habitIndex: clamp(habitIndex),
        projection,
        chapters,
        disclaimer:
          'Educational Simulation Only: This story illustrates general population wellness patterns. It never predicts an individual’s future disease with certainty.',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Unable to generate wellness story.' }, { status: 500 });
  }
}
