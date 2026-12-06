import { NextResponse } from 'next/server';
import { getAIStatus } from '@/lib/server/ai';
import { isSupabaseConfigured } from '@/lib/server/auth';

export async function GET() {
  const ai = getAIStatus();
  return NextResponse.json({
    ok: true,
    aiConfigured: ai.configured,
    aiProvider: ai.provider,
    authProvider: isSupabaseConfigured() ? 'supabase' : 'local-session',
    timestamp: new Date().toISOString(),
  });
}
