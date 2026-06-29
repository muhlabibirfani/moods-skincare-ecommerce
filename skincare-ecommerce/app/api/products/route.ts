import { NextResponse } from 'next/server';
import { publicProducts } from '@/lib/data';

export async function GET() {
  return NextResponse.json({
    data: publicProducts,
    total: publicProducts.length,
  });
}
