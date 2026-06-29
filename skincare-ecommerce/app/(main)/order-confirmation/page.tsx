'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useOrderStore, type StoredOrder } from '@/lib/store';

export default function OrderConfirmationPage() {
  const [order, setOrder] = useState<StoredOrder | null>(null);
  const orders = useOrderStore((state) => state.orders);

  useEffect(() => {
    const stored = window.sessionStorage.getItem('moods:last-order');
    if (stored) {
      setOrder(JSON.parse(stored));
      return;
    }

    if (orders[0]) {
      setOrder(orders[0]);
    }
  }, [orders]);

  return (
    <main className="min-h-screen bg-background px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <Card className="p-8 text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent text-white">
            <CheckCircle2 size={32} />
          </div>

          <h1 className="mb-4 font-display text-4xl font-bold text-primary">Pesanan Diterima</h1>

          {order ? (
            <div className="space-y-4 text-neutral-700">
              <p>
                Terima kasih, {order.customer.firstName}. Nomor pesanan Anda adalah{' '}
                <span className="font-semibold text-primary">{order.orderNumber}</span>.
              </p>
              <div className="rounded-lg bg-background p-4 text-left">
                <p className="flex justify-between">
                  <span>Status</span>
                  <span className="font-semibold text-primary">{order.status}</span>
                </p>
                <p className="flex justify-between">
                  <span>Pembayaran</span>
                  <span className="font-semibold text-primary">{order.paymentMethod}</span>
                </p>
                <p className="flex justify-between">
                  <span>Total</span>
                  <span className="font-semibold text-accent">{order.totals.grandTotalFormatted}</span>
                </p>
              </div>
              <p className="text-sm">
                Ringkasan pesanan demo tersimpan di browser. Integrasi email akan mengirim konfirmasi otomatis setelah
                provider seperti Resend atau SendGrid diaktifkan.
              </p>
            </div>
          ) : (
            <p className="text-neutral-700">Belum ada pesanan terbaru di sesi browser ini.</p>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/products" className="flex-1">
              <Button className="w-full">Belanja Lagi</Button>
            </Link>
            <Link href="/account" className="flex-1">
              <Button variant="outline" className="w-full">
                Lihat Akun
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </main>
  );
}
