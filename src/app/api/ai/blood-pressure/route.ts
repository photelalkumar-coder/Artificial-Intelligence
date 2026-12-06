import { NextResponse } from 'next/server';
import { z } from 'zod';
import { callServerAIJson } from '@/lib/server/ai';

const schema = z.object({
  age: z.coerce.number().int().min(1).max(120),
  systolic: z.coerce.number().min(60).max(260),
  diastolic: z.coerce.number().min(40).max(160),
  temperature: z.coerce.number().min(33).max(110),
  tempUnit: z.enum(['F', 'C']),
  heartRate: z.coerce.number().min(35).max(220).optional(),
  symptoms: z.array(z.string()).default([]),
});

interface BPResult {
  bpCategory: string;
  bpSeverity: 'low' | 'moderate' | 'elevated';
  tempC: number;
  tempF: number;
  tempStatus: string;
  explanation: string;
  guidance: string[];
  urgentWarning?: string;
}

function evaluateLocally(input: z.infer<typeof schema>): BPResult {
  const tempF = input.tempUnit === 'C' ? Number(((input.temperature * 9) / 5 + 32).toFixed(1)) : input.temperature;
  const tempC = input.tempUnit === 'F' ? Number((((input.temperature - 32) * 5) / 9).toFixed(1)) : input.temperature;

  let bpCategory = 'Normal Educational Range';
  let bpSeverity: 'low' | 'moderate' | 'elevated' = 'low';

  if (input.systolic >= 180 || input.diastolic >= 120) {
    bpCategory = 'Hypertensive Crisis Range (Seek Immediate Care)';
    bpSeverity = 'elevated';
  } else if (input.systolic >= 140 || input.diastolic >= 90) {
    bpCategory = 'Stage 2 High Blood Pressure Range';
    bpSeverity = 'elevated';
  } else if ((input.systolic >= 130 && input.systolic <= 139) || (input.diastolic >= 80 && input.diastolic <= 89)) {
    bpCategory = 'Stage 1 High Blood Pressure Range';
    bpSeverity = 'moderate';
  } else if (input.systolic >= 120 && input.systolic <= 129 && input.diastolic < 80) {
    bpCategory = 'Elevated Blood Pressure Range';
    bpSeverity = 'moderate';
  } else if (input.systolic < 90 || input.diastolic < 60) {
    bpCategory = 'Low Blood Pressure (Hypotensive) Range';
    bpSeverity = 'moderate';
  }

  let tempStatus = 'Normal Body Temperature';
  if (tempF >= 103) tempStatus = 'High Fever Range — Prompt Clinical Review Advised';
  else if (tempF >= 100.4) tempStatus = 'Fever Range';
  else if (tempF >= 99.5) tempStatus = 'Mildly Elevated Temperature';
  else if (tempF < 95) tempStatus = 'Low Body Temperature Range';

  const guidance = [
    'Rest quietly for 5 minutes with feet flat on the floor before taking a repeat blood pressure reading.',
    'Keep a 7-day log of morning and evening readings to share with your clinician.',
    'Stay hydrated and avoid excess sodium, caffeine, or nicotine right before measuring.',
  ];

  const urgentWarning =
    input.systolic >= 180 || input.diastolic >= 120 || tempF >= 103
      ? 'Readings in this range warrant prompt medical evaluation, especially if accompanied by chest pain, dizziness, vision changes, or shortness of breath.'
      : undefined;

  return {
    bpCategory,
    bpSeverity,
    tempC,
    tempF,
    tempStatus,
    explanation: `A reading of ${input.systolic}/${input.diastolic} mmHg at age ${input.age} falls in the "${bpCategory}" educational reference band, with body temperature ${tempF}°F (${tempC}°C).`,
    guidance,
    urgentWarning,
  };
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Please enter valid blood pressure, age, and temperature values.' },
        { status: 400 }
      );
    }

    const input = parsed.data;
    if (input.diastolic >= input.systolic) {
      return NextResponse.json(
        { error: 'Systolic (top) pressure must be higher than diastolic (bottom) pressure.' },
        { status: 400 }
      );
    }

    const baseResult = evaluateLocally(input);

    const aiResult = await callServerAIJson<{ explanation: string; guidance: string[] }>({
      systemPrompt:
        'You are a patient-education assistant explaining blood pressure and temperature readings simply without diagnosing. Return JSON: { "explanation": string, "guidance": string[] (3 items) }.',
      userPrompt: JSON.stringify({ ...input, classification: baseResult.bpCategory, tempStatus: baseResult.tempStatus }),
    });

    if (aiResult) {
      return NextResponse.json({
        mode: 'live-ai',
        provider: aiResult.provider,
        result: {
          ...baseResult,
          explanation: aiResult.data.explanation || baseResult.explanation,
          guidance: aiResult.data.guidance?.length ? aiResult.data.guidance : baseResult.guidance,
        },
        disclaimer: 'Educational reference based on standard clinical ranges — not a medical diagnosis.',
      });
    }

    return NextResponse.json({
      mode: 'demo',
      provider: 'demo',
      result: baseResult,
      disclaimer: 'Demo Mode Educational Reference — consult a qualified healthcare provider to interpret personal vitals.',
    });
  } catch {
    return NextResponse.json({ error: 'Failed to process blood pressure check.' }, { status: 500 });
  }
}
