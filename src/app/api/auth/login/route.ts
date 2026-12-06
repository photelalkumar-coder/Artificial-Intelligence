import { NextResponse } from 'next/server';
import { z } from 'zod';
import {
  createServerSupabaseClient,
  SESSION_COOKIE_NAME,
  signSessionToken,
} from '@/lib/server/auth';
import { findUserByEmail, verifyPassword } from '@/lib/server/store';

const loginSchema = z.object({
  email: z.string().email().optional(),
  password: z.string().min(6).optional(),
  demo: z.boolean().optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Please provide a valid email and password (minimum 6 characters).' },
        { status: 400 }
      );
    }

    if (parsed.data.demo) {
      const demoUser = await findUserByEmail('demo@aihealthcare.dev');
      if (!demoUser) {
        return NextResponse.json({ error: 'Demo profile unavailable.' }, { status: 500 });
      }
      const token = signSessionToken({
        userId: demoUser.id,
        email: demoUser.email,
        name: demoUser.name,
      });
      const { passwordHash: _, ...profile } = demoUser;
      const res = NextResponse.json({ user: profile, mode: 'demo-account' });
      res.cookies.set(SESSION_COOKIE_NAME, token, {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: 60 * 60 * 24 * 7,
      });
      return res;
    }

    const email = parsed.data.email?.trim().toLowerCase();
    const password = parsed.data.password;
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required.' },
        { status: 400 }
      );
    }

    // Try Supabase Auth first if configured
    const supabase = createServerSupabaseClient();
    if (supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (!error && data.user) {
        const userId = data.user.id;
        const name = (data.user.user_metadata?.name as string) || email.split('@')[0];
        const token = signSessionToken({ userId, email, name });
        const res = NextResponse.json({
          user: {
            id: userId,
            email,
            name,
            role: 'member',
            createdAt: data.user.created_at,
          },
          mode: 'supabase',
        });
        res.cookies.set(SESSION_COOKIE_NAME, token, {
          httpOnly: true,
          sameSite: 'lax',
          secure: process.env.NODE_ENV === 'production',
          path: '/',
          maxAge: 60 * 60 * 24 * 7,
        });
        return res;
      }
    }

    // Local signed session fallback
    const user = await findUserByEmail(email);
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return NextResponse.json(
        { error: 'Invalid email or password.' },
        { status: 401 }
      );
    }

    const token = signSessionToken({
      userId: user.id,
      email: user.email,
      name: user.name,
    });
    const { passwordHash: _, ...profile } = user;
    const res = NextResponse.json({ user: profile, mode: 'local-session' });
    res.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: 'Unable to process sign-in request.' }, { status: 500 });
  }
}
