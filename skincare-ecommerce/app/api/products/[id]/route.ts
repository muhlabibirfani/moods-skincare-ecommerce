import { NextResponse } from 'next/server';
import { publicProducts } from '@/lib/data';

interface ProductRouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, context: ProductRouteContext) {
  const { id } = await context.params;
  const product = publicProducts.find((item) => item.id === id);

  if (!product) {
    return NextResponse.json({ error: 'Produk tidak ditemukan.' }, { status: 404 });
  }

  return NextResponse.json({ data: product });
}
