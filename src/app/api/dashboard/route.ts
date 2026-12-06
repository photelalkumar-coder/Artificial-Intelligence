import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getAIStatus } from '@/lib/server/ai';
import { getAuthenticatedUser, isSupabaseConfigured } from '@/lib/server/auth';
import {
  addVitalLog,
  getUserDashboardData,
  updateUserProfile,
} from '@/lib/server/store';
import type { DashboardPayload } from '@/types/health';

export async function GET() {
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  }

  const { assessments, vitals, timeline } = await getUserDashboardData(user.id);
  const latestVital = vitals[vitals.length - 1];
  const baseScore = latestVital?.wellnessScore ?? 80;
  const illustrativeHealthScore = Math.max(40, Math.min(96, baseScore));

  const ai = getAIStatus();

  const recommendations: DashboardPayload['recommendations'] = [
    {
      id: 'rec-1',
      title: 'Consistent Morning Hydration & Walk',
      detail: 'Aim for 150 minutes of brisk weekly movement and steady hydration to support resting blood pressure.',
      priority: 'Routine',
    },
    {
      id: 'rec-2',
      title: 'Balanced Fiber & Glycemic Pacing',
      detail: 'Pair complex carbohydrates with protein and leafy greens to smooth post-meal glucose curves.',
      priority: 'Focus',
    },
    {
      id: 'rec-3',
      title: 'Annual Clinical Preventive Checkup',
      detail: 'Share your saved Blood Pressure and Lab Analyzer summaries during your next licensed physician visit.',
      priority: 'Preventive',
    },
  ];

  const payload: DashboardPayload = {
    user,
    illustrativeHealthScore,
    vitalsHistory: vitals,
    assessments,
    recommendations,
    timeline,
    systemStatus: {
      aiConfigured: ai.configured,
      aiProvider: ai.provider,
      authProvider: isSupabaseConfigured() ? 'supabase' : 'local-session',
    },
  };

  return NextResponse.json(payload);
}

const profileSchema = z.object({
  name: z.string().trim().min(2).max(80).optional(),
  age: z.coerce.number().int().min(1).max(120).optional(),
  bloodGroup: z.string().trim().max(10).optional(),
  city: z.string().trim().max(80).optional(),
});

export async function PATCH(req: Request) {
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  }

  const body = await req.json();
  const parsed = profileSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid profile values.' }, { status: 400 });
  }

  const updated = await updateUserProfile(user.id, parsed.data);
  return NextResponse.json({ user: updated || { ...user, ...parsed.data } });
}

const vitalSchema = z.object({
  systolic: z.coerce.number().min(60).max(260),
  diastolic: z.coerce.number().min(40).max(160),
  heartRate: z.coerce.number().min(35).max(220),
  glucoseMgDl: z.coerce.number().min(40).max(500),
});

export async function POST(req: Request) {
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  }

  const body = await req.json();
  const parsed = vitalSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Please enter valid vital ranges.' }, { status: 400 });
  }

  const log = await addVitalLog(user.id, parsed.data);
  return NextResponse.json({ log });
}
