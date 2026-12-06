import { NextResponse } from 'next/server';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  topic: z.string().trim().min(2).max(100),
  message: z.string().trim().min(10, 'Message must be at least 10 characters.').max(2000),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid contact form data.' },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      ticketId: `AIH-${Math.floor(100000 + Math.random() * 900000)}`,
      receivedAt: new Date().toISOString(),
      message: 'Thank you for contacting Artificial Intelligence in Healthcare. Our team will respond within 1 business day.',
    });
  } catch {
    return NextResponse.json({ error: 'Could not submit inquiry.' }, { status: 500 });
  }
}
