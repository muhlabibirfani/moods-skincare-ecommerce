import crypto from 'crypto';
import { NextResponse } from 'next/server';
import { getMidtransConfig } from '@/lib/backend';

interface MidtransNotification {
  order_id?: string;
  status_code?: string;
  gross_amount?: string;
  signature_key?: string;
  transaction_status?: string;
  fraud_status?: string;
  payment_type?: string;
}

export async function POST(request: Request) {
  const notification = (await request.json()) as MidtransNotification;
  const { serverKey } = getMidtransConfig();

  if (!serverKey) {
    return NextResponse.json({ error: 'MIDTRANS_SERVER_KEY belum dikonfigurasi.' }, { status: 503 });
  }

  const signatureSource = `${notification.order_id || ''}${notification.status_code || ''}${
    notification.gross_amount || ''
  }${serverKey}`;
  const signature = crypto.createHash('sha512').update(signatureSource).digest('hex');

  if (signature !== notification.signature_key) {
    return NextResponse.json({ error: 'Signature Midtrans tidak valid.' }, { status: 401 });
  }

  return NextResponse.json({
    data: {
      orderNumber: notification.order_id,
      transactionStatus: notification.transaction_status,
      fraudStatus: notification.fraud_status,
      paymentType: notification.payment_type,
      receivedAt: new Date().toISOString(),
    },
  });
}
