import type { Metadata } from 'next';
import { Card } from '@/components/ui/Card';

export const metadata: Metadata = {
  title: 'Kebijakan Privasi | Moods Skincare',
  description: 'Cara Moods Skincare mengumpulkan, memakai, dan melindungi data pelanggan.',
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-background px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 font-display text-4xl font-bold text-primary md:text-5xl">Kebijakan Privasi</h1>
        <Card className="space-y-6 p-6 md:p-8">
          <p className="text-neutral-700">
            Moods mengumpulkan data yang diperlukan untuk memproses pesanan, mengirim notifikasi, dan memberi
            pengalaman belanja yang relevan. Data ini dapat mencakup nama, email, nomor telepon, alamat pengiriman,
            riwayat pesanan, dan preferensi newsletter.
          </p>
          <section className="space-y-2">
            <h2 className="text-xl font-semibold text-primary">Penggunaan Data</h2>
            <p className="text-neutral-700">
              Data pelanggan dipakai untuk checkout, pengiriman, layanan pelanggan, pencegahan penyalahgunaan,
              analitik konversi, dan komunikasi promosi jika pelanggan menyetujuinya.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-xl font-semibold text-primary">Pembayaran</h2>
            <p className="text-neutral-700">
              Moods tidak menyimpan data kartu kredit atau data pembayaran sensitif. Pemrosesan pembayaran
              didelegasikan ke payment gateway yang sesuai standar keamanan industri.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-xl font-semibold text-primary">Hak Pelanggan</h2>
            <p className="text-neutral-700">
              Pelanggan dapat meminta akses, koreksi, atau penghapusan data pribadi dengan menghubungi tim Moods
              melalui halaman kontak.
            </p>
          </section>
        </Card>
      </div>
    </main>
  );
}
