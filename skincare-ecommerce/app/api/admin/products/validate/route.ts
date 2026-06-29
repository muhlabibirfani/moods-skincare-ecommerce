import { NextResponse } from 'next/server';
import { ZodError } from 'zod';
import { adminProductSchema } from '@/lib/api-schemas';

export async function POST(request: Request) {
  try {
    const product = adminProductSchema.parse(await request.json());

    if (product.bpomStatus === 'verified' && !product.bpomVerifiedAt) {
      return NextResponse.json(
        { error: 'Tanggal verifikasi BPOM wajib diisi untuk produk verified.' },
        { status: 400 }
      );
    }

    return NextResponse.json({
      data: {
        valid: true,
        message: 'Produk valid dan siap disimpan ke database/admin panel.',
      },
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { error: 'Data produk belum valid.', details: error.flatten() },
        { status: 400 }
      );
    }

    return NextResponse.json({ error: 'Validasi produk gagal.' }, { status: 500 });
  }
}
