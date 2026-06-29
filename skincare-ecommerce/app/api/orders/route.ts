import { NextResponse } from 'next/server';
import { ZodError } from 'zod';
import { createOrder } from '@/lib/backend';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const order = createOrder(body);

    return NextResponse.json({ data: order }, { status: 201 });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { error: 'Data pesanan belum lengkap.', details: error.flatten() },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Pesanan gagal dibuat.' },
      { status: 400 }
    );
  }
}
