'use client';

import React from 'react';
import Link from 'next/link';
import { useCartStore } from '@/lib/store';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ProductImage } from '@/components/ui/ProductImage';
import { formatCurrency } from '@/lib/utils';
import { Trash2, Plus, Minus } from 'lucide-react';

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);

  const totalPrice = getTotalPrice();
  const shippingCost = 50000;
  const freeShippingThreshold = 500000;
  const isFreeShipping = totalPrice >= freeShippingThreshold;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - totalPrice);
  const finalShipping = isFreeShipping ? 0 : shippingCost;
  const grandTotal = totalPrice + finalShipping;

  if (items.length === 0) {
    return (
      <main className="min-h-screen py-12 px-4 bg-background">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-display text-4xl font-bold text-primary mb-12">Keranjang Belanja</h1>

          <Card className="text-center py-12">
            <p className="text-neutral-600 text-lg mb-6">Keranjang Anda kosong</p>
            <Link href="/products">
              <Button>Mulai Belanja</Button>
            </Link>
          </Card>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen py-12 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <h1 className="font-display text-4xl font-bold text-primary mb-12">Keranjang Belanja</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <Card key={item.productId} className="flex items-center gap-4 p-4">
                {/* Product Image */}
                <ProductImage product={item.product} className="h-24 w-24 shrink-0" sizes="96px" />

                {/* Product Info */}
                <div className="flex-1">
                  <Link
                    href={`/products/${item.productId}`}
                    className="font-semibold text-primary hover:text-accent transition-colors"
                  >
                    {item.product.name}
                  </Link>
                  <p className="text-sm text-neutral-600">{item.product.tagline}</p>
                  <p className="font-bold text-accent mt-2">{formatCurrency(item.product.price)}</p>
                  <p className="mt-1 text-xs text-neutral-500">Stok tersedia: {item.product.stock}</p>
                </div>

                {/* Quantity */}
                <div className="flex items-center border border-neutral-300 rounded">
                  <button
                    onClick={() => updateQuantity(item.productId, Math.max(1, item.quantity - 1))}
                    className="px-2 py-1 hover:bg-neutral-100"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="px-3 py-1">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                    className="px-2 py-1 hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-40"
                    disabled={item.quantity >= item.product.stock}
                    aria-label={`Tambah ${item.product.name}`}
                  >
                    <Plus size={16} />
                  </button>
                </div>

                {/* Subtotal */}
                <div className="text-right w-24">
                  <p className="text-sm text-neutral-600">Subtotal</p>
                  <p className="font-bold text-primary">
                    {formatCurrency(item.product.price * item.quantity)}
                  </p>
                </div>

                {/* Remove */}
                <button
                  onClick={() => removeItem(item.productId)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded transition-colors"
                >
                  <Trash2 size={20} />
                </button>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-24 space-y-4 p-6">
              <h3 className="font-semibold text-lg text-primary">Ringkasan Pesanan</h3>

              <div className="space-y-3 border-t border-b border-neutral-200 py-4">
                <div className="flex justify-between">
                  <span className="text-neutral-600">Subtotal</span>
                  <span className="font-semibold">{formatCurrency(totalPrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">Ongkos Kirim</span>
                  <span className={`font-semibold ${isFreeShipping ? 'text-green-600' : ''}`}>
                    {isFreeShipping ? 'GRATIS' : formatCurrency(finalShipping)}
                  </span>
                </div>
              </div>

              {isFreeShipping && (
                <div className="bg-green-50 border border-green-200 text-green-700 px-3 py-2 rounded text-sm">
                  Gratis ongkos kirim aktif.
                </div>
              )}

              {!isFreeShipping && (
                <div className="rounded border border-neutral-200 bg-background px-3 py-2 text-sm text-neutral-700">
                  Tambah {formatCurrency(remainingForFreeShipping)} lagi untuk gratis ongkir.
                </div>
              )}

              <div className="flex justify-between items-center bg-neutral-50 p-4 rounded">
                <span className="font-semibold text-primary">Total</span>
                <span className="text-2xl font-bold text-accent">{formatCurrency(grandTotal)}</span>
              </div>

              <Link href="/checkout" className="w-full">
                <Button size="lg" className="w-full">
                  Lanjut ke Checkout
                </Button>
              </Link>

              <Link href="/products" className="w-full">
                <Button variant="outline" size="lg" className="w-full">
                  Lanjutkan Belanja
                </Button>
              </Link>

              <p className="text-sm text-neutral-600">
                Checkout bisa dilanjutkan sebagai tamu tanpa membuat akun.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}
