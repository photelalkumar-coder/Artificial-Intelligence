import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getAuthenticatedUser } from '@/lib/server/auth';
import { addAssessmentRecord, deleteAssessmentRecord } from '@/lib/server/store';

const createSchema = z.object({
  type: z.enum([
    'symptom-checker',
    'blood-pressure',
    'diabetes-risk',
    'heart-health',
    'report-analyzer',
    'future-story',
    'ai-assistant',
    'interaction-checker',
    'bmi-wellness',
  ]),
  title: z.string().trim().min(2).max(120),
  summary: z.string().trim().min(2).max(500),
  riskLabel: z.string().trim().min(2).max(60),
  status: z.enum(['low', 'moderate', 'elevated', 'info']),
  mode: z.enum(['live-ai', 'demo']),
  details: z.record(z.unknown()).default({}),
});

export async function POST(req: Request) {
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json(
      { error: 'Please sign in to save assessments to your dashboard.' },
      { status: 401 }
    );
  }

  const body = await req.json();
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid assessment payload.' }, { status: 400 });
  }

  const record = await addAssessmentRecord({
    userId: user.id,
    ...parsed.data,
  });

  return NextResponse.json({ record });
}

export async function DELETE(req: Request) {
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) {
    return NextResponse.json({ error: 'Assessment ID required.' }, { status: 400 });
  }

  const removed = await deleteAssessmentRecord(user.id, id);
  if (!removed) {
    return NextResponse.json({ error: 'Assessment not found.' }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
