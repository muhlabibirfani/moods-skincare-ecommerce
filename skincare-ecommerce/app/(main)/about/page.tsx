import React from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <main className="min-h-screen py-12 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-primary mb-12">Tentang Moods</h1>

        <div className="space-y-8">
          <Card className="space-y-4">
            <h2 className="font-display text-3xl font-bold text-primary">Misi Kami</h2>
            <p className="text-neutral-700">
              Kami percaya bahwa skincare yang baik bukan hanya tentang hasil, tetapi tentang perjalanan merawat diri
              sendiri. Moods hadir untuk membuat skincare menjadi lebih mudah, terjangkau, dan menyenangkan bagi setiap
              orang di Indonesia.
            </p>
          </Card>

          <Card className="space-y-4">
            <h2 className="font-display text-3xl font-bold text-primary">Nilai Kami</h2>
            <ul className="space-y-3 text-neutral-700">
              <li>🌿 <strong>Clean Beauty:</strong> Semua produk kami bebas dari harmful chemicals</li>
              <li>🔬 <strong>Transparency:</strong> Kami selalu jujur tentang bahan dan proses</li>
              <li>💚 <strong>Sustainability:</strong> Packaging ramah lingkungan</li>
              <li>👥 <strong>Community:</strong> Membangun komunitas skincare yang supportif</li>
            </ul>
          </Card>

          <Card className="space-y-4">
            <h2 className="font-display text-3xl font-bold text-primary">Sertifikasi & Approvals</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-neutral-50 rounded">
                <p className="text-2xl mb-2">✓</p>
                <p className="text-sm font-semibold">BPOM Approved</p>
              </div>
              <div className="text-center p-4 bg-neutral-50 rounded">
                <p className="text-2xl mb-2">🌿</p>
                <p className="text-sm font-semibold">Cruelty-Free</p>
              </div>
              <div className="text-center p-4 bg-neutral-50 rounded">
                <p className="text-2xl mb-2">⚗️</p>
                <p className="text-sm font-semibold">Dermatologist Tested</p>
              </div>
              <div className="text-center p-4 bg-neutral-50 rounded">
                <p className="text-2xl mb-2">🌍</p>
                <p className="text-sm font-semibold">Eco-Friendly</p>
              </div>
            </div>
          </Card>

          <div className="flex gap-4 flex-col sm:flex-row pt-8">
            <Link href="/contact" className="flex-1">
              <Button size="lg" className="w-full">
                Hubungi Kami
              </Button>
            </Link>
            <Link href="/products" className="flex-1">
              <Button variant="outline" size="lg" className="w-full">
                Lihat Produk
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
