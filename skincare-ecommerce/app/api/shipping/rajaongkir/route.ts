import { NextResponse } from 'next/server';
import { ZodError } from 'zod';
import { shippingRateSchema } from '@/lib/api-schemas';

const demoRates = {
  jne: { service: 'REG', description: 'Layanan Reguler', cost: 22000, etd: '2-3' },
  tiki: { service: 'ONS', description: 'Over Night Service', cost: 38000, etd: '1-2' },
  pos: { service: 'Pos Reguler', description: 'Layanan Pos Reguler', cost: 25000, etd: '3-4' },
};

export async function POST(request: Request) {
  try {
    const payload = shippingRateSchema.parse(await request.json());
    const apiKey = process.env.RAJAONGKIR_API_KEY || process.env.SHIPPING_API_KEY || '';
    const origin = process.env.RAJAONGKIR_ORIGIN_CITY_ID || '152';
    const accountType = process.env.RAJAONGKIR_ACCOUNT_TYPE || 'starter';

    if (!apiKey) {
      const rate = demoRates[payload.courier];

      return NextResponse.json({
        data: {
          provider: 'rajaongkir',
          mode: 'demo',
          courier: payload.courier,
          service: rate.service,
          description: rate.description,
          etd: rate.etd,
          cost: rate.cost,
          note: 'RAJAONGKIR_API_KEY belum diisi, memakai tarif demo.',
        },
      });
    }

    const response = await fetch(`https://api.rajaongkir.com/${accountType}/cost`, {
      method: 'POST',
      headers: {
        key: apiKey,
        'content-type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        origin,
        destination: payload.destination,
        weight: String(payload.weight),
        courier: payload.courier,
      }),
    });

    const result = await response.json();

    if (!response.ok || result.rajaongkir?.status?.code >= 400) {
      return NextResponse.json(
        {
          error: result.rajaongkir?.status?.description || 'Gagal menghitung ongkir RajaOngkir.',
          details: result,
        },
        { status: response.ok ? 400 : response.status }
      );
    }

    const firstCost = result.rajaongkir.results?.[0]?.costs?.[0];
    const firstValue = firstCost?.cost?.[0];

    if (!firstCost || !firstValue) {
      return NextResponse.json({ error: 'Tarif RajaOngkir tidak tersedia untuk rute ini.' }, { status: 404 });
    }

    return NextResponse.json({
      data: {
        provider: 'rajaongkir',
        mode: 'live',
        courier: payload.courier,
        service: firstCost.service,
        description: firstCost.description,
        etd: firstValue.etd,
        cost: firstValue.value,
      },
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json({ error: 'Data ongkir belum valid.', details: error.flatten() }, { status: 400 });
    }

    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Gagal menghitung ongkir.' },
      { status: 500 }
    );
  }
}
