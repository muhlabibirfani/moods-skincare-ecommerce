import { NextResponse } from 'next/server';
import { ZodError } from 'zod';
import { newsletterSchema } from '@/lib/api-schemas';

export async function POST(request: Request) {
  try {
    const subscriber = newsletterSchema.parse(await request.json());

    return NextResponse.json(
      {
        data: {
          id: `SUB-${Date.now().toString().slice(-8)}`,
          email: subscriber.email,
          status: 'subscribed',
          createdAt: new Date().toISOString(),
        },
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json({ error: 'Email tidak valid.', details: error.flatten() }, { status: 400 });
    }

    return NextResponse.json({ error: 'Newsletter gagal diproses.' }, { status: 500 });
  }
}
