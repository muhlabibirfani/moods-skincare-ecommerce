import type { Metadata } from 'next';
import { Card } from '@/components/ui/Card';

export const metadata: Metadata = {
  title: 'Syarat & Ketentuan | Moods Skincare',
  description: 'Syarat penggunaan dan ketentuan transaksi di Moods Skincare.',
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 font-display text-4xl font-bold text-primary md:text-5xl">Syarat & Ketentuan</h1>
        <Card className="space-y-6 p-6 md:p-8">
          <p className="text-neutral-700">
            Dengan menggunakan website Moods, pelanggan menyetujui ketentuan belanja, pembayaran, pengiriman, retur,
            dan penggunaan data yang dijelaskan di halaman ini serta halaman kebijakan terkait.
          </p>
          <section className="space-y-2">
            <h2 className="text-xl font-semibold text-primary">Informasi Produk</h2>
            <p className="text-neutral-700">
              Kami berusaha menampilkan informasi produk, harga, stok, ingredients, dan nomor BPOM secara akurat.
              Jika terjadi kesalahan data, Moods berhak menghubungi pelanggan sebelum pesanan diproses.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-xl font-semibold text-primary">Pembayaran & Pengiriman</h2>
            <p className="text-neutral-700">
              Pembayaran diproses melalui payment gateway. Ongkir dihitung berdasarkan metode pengiriman, alamat, dan
              aturan promosi yang berlaku saat checkout.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-xl font-semibold text-primary">Batasan Klaim</h2>
            <p className="text-neutral-700">
              Produk skincare dapat memberikan hasil berbeda pada tiap individu. Informasi di website ini tidak
              menggantikan saran dokter atau tenaga kesehatan profesional.
            </p>
          </section>
        </Card>
      </div>
    </main>
  );
}
