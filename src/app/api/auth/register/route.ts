import { NextResponse } from 'next/server';
import { z } from 'zod';
import {
  createServerSupabaseClient,
  SESSION_COOKIE_NAME,
  signSessionToken,
} from '@/lib/server/auth';
import { createUser, findUserByEmail } from '@/lib/server/store';

const registerSchema = z.object({
  name: z.string().trim().min(2, 'Full name must be at least 2 characters.'),
  email: z.string().trim().email('Enter a valid email address.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
  age: z.coerce.number().int().min(1).max(120).optional(),
  city: z.string().trim().max(80).optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid registration data.' },
        { status: 400 }
      );
    }

    const { name, email, password, age, city } = parsed.data;
    const existing = await findUserByEmail(email);
    if (existing) {
      return NextResponse.json(
        { error: 'An account with this email already exists.' },
        { status: 409 }
      );
    }

    const supabase = createServerSupabaseClient();
    if (supabase) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { name, age, city } },
      });
      if (error) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      if (data.user) {
        const token = signSessionToken({
          userId: data.user.id,
          email,
          name,
        });
        const res = NextResponse.json({
          user: {
            id: data.user.id,
            name,
            email,
            age,
            city,
            role: 'member',
            createdAt: new Date().toISOString(),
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

    const user = await createUser({ name, email, password, age, city });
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
    return NextResponse.json({ error: 'Unable to create account.' }, { status: 500 });
  }
}
