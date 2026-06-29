import type { Metadata } from 'next';
import { Card } from '@/components/ui/Card';

export const metadata: Metadata = {
  title: 'Retur & Refund | Moods Skincare',
  description: 'Kebijakan retur dan refund produk skincare Moods.',
};

export default function ReturnsPage() {
  return (
    <main className="min-h-screen bg-background px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 font-display text-4xl font-bold text-primary md:text-5xl">Retur & Refund</h1>
        <Card className="space-y-6 p-6 md:p-8">
          <p className="text-neutral-700">
            Karena alasan higienitas, produk skincare tidak dapat diretur jika segel atau kemasan sudah dibuka,
            kecuali produk diterima dalam kondisi rusak, salah kirim, atau tidak sesuai pesanan.
          </p>
          <section className="space-y-2">
            <h2 className="text-xl font-semibold text-primary">Syarat Retur</h2>
            <p className="text-neutral-700">
              Ajukan retur maksimal 2 x 24 jam setelah paket diterima dengan menyertakan nomor pesanan, foto paket,
              foto produk, dan kondisi segel.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-xl font-semibold text-primary">Refund</h2>
            <p className="text-neutral-700">
              Refund diproses setelah tim Moods memverifikasi klaim. Biaya pengiriman dapat dikembalikan jika
              kesalahan berasal dari pihak Moods atau mitra pengiriman.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-xl font-semibold text-primary">Reaksi Kulit</h2>
            <p className="text-neutral-700">
              Lakukan patch test sebelum memakai produk baru. Jika muncul iritasi, hentikan pemakaian dan konsultasi
              dengan profesional kesehatan.
            </p>
          </section>
        </Card>
      </div>
    </main>
  );
}
