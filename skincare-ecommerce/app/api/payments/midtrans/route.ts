import { NextResponse } from 'next/server';
import { ZodError } from 'zod';
import { createOrder, getMidtransConfig, toMidtransPayload } from '@/lib/backend';
import { midtransPaymentSchema } from '@/lib/api-schemas';

export async function POST(request: Request) {
  try {
    const payload = midtransPaymentSchema.parse(await request.json());
    const order = createOrder(payload);
    const config = getMidtransConfig();

    if (!config.serverKey) {
      return NextResponse.json(
        {
          data: {
            order,
            payment: {
              provider: 'midtrans',
              mode: 'not_configured',
              redirectUrl: null,
              token: null,
            },
          },
          error: 'MIDTRANS_SERVER_KEY belum diisi. Tambahkan sandbox server key di environment.',
        },
        { status: 503 }
      );
    }

    const authorization = Buffer.from(`${config.serverKey}:`).toString('base64');
    const response = await fetch(config.snapEndpoint, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: `Basic ${authorization}`,
      },
      body: JSON.stringify(toMidtransPayload(order)),
    });

    const snap = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        {
          error: snap.error_messages?.[0] || 'Gagal membuat transaksi Midtrans.',
          details: snap,
        },
        { status: response.status }
      );
    }

    return NextResponse.json({
      data: {
        order,
        payment: {
          provider: 'midtrans',
          mode: config.isProduction ? 'production' : 'sandbox',
          redirectUrl: snap.redirect_url,
          token: snap.token,
        },
      },
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { error: 'Data pembayaran belum lengkap.', details: error.flatten() },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Pembayaran gagal dibuat.' },
      { status: 500 }
    );
  }
}
