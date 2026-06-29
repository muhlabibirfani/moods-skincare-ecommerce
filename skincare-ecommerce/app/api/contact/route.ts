import { NextResponse } from 'next/server';
import { ZodError } from 'zod';
import { contactSchema } from '@/lib/api-schemas';

export async function POST(request: Request) {
  try {
    const message = contactSchema.parse(await request.json());

    return NextResponse.json(
      {
        data: {
          id: `MSG-${Date.now().toString().slice(-8)}`,
          ...message,
          status: 'received',
          createdAt: new Date().toISOString(),
        },
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { error: 'Pesan belum lengkap atau email tidak valid.', details: error.flatten() },
        { status: 400 }
      );
    }

    return NextResponse.json({ error: 'Pesan gagal dikirim.' }, { status: 500 });
  }
}
