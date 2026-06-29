'use client';

import { useState } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';

const defaultForm = {
  name: '',
  tagline: '',
  price: '149000',
  image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop',
  rating: '0',
  reviews: '0',
  skinTypes: 'normal,sensitive',
  concerns: 'dull',
  description: '',
  ingredients: 'Niacinamide,Hyaluronic Acid',
  howToUse: '',
  stock: '10',
  bpomNumber: '',
  bpomStatus: 'pending',
  bpomVerifiedAt: '',
};

export default function AdminProductsPage() {
  const [form, setForm] = useState(defaultForm);
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (field: keyof typeof defaultForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const validateProduct = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus('');

    try {
      const payload = {
        ...form,
        price: Number(form.price),
        rating: Number(form.rating),
        reviews: Number(form.reviews),
        stock: Number(form.stock),
        skinTypes: form.skinTypes.split(',').map((item) => item.trim()).filter(Boolean),
        concerns: form.concerns.split(',').map((item) => item.trim()).filter(Boolean),
        ingredients: form.ingredients.split(',').map((item) => item.trim()).filter(Boolean),
        bpomVerifiedAt: form.bpomVerifiedAt || undefined,
      };

      const response = await fetch('/api/admin/products/validate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Produk belum valid.');
      }

      setStatus(result.data.message);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Produk belum valid.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-background px-4 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <h1 className="font-display text-4xl font-bold text-primary">Admin Produk</h1>
          <p className="mt-2 text-neutral-700">
            Form demo untuk validasi produk sebelum disimpan ke database produksi.
          </p>
        </div>

        <Card className="mb-8 flex gap-3 border border-neutral-200 bg-white p-4 text-sm text-neutral-700">
          <AlertTriangle className="mt-0.5 shrink-0 text-accent" size={18} />
          <p>
            Pastikan nomor BPOM sudah dicek manual di cekbpom.pom.go.id sebelum produk dipublish. Produk publik hanya
            boleh memakai status verified setelah validasi manual selesai.
          </p>
        </Card>

        <Card className="p-6">
          <form onSubmit={validateProduct} className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Input label="Nama Produk" value={form.name} onChange={(e) => updateField('name', e.target.value)} />
            <Input label="Tagline" value={form.tagline} onChange={(e) => updateField('tagline', e.target.value)} />
            <Input label="Harga" type="number" value={form.price} onChange={(e) => updateField('price', e.target.value)} />
            <Input label="Image URL" value={form.image} onChange={(e) => updateField('image', e.target.value)} />
            <Input label="Rating" type="number" step="0.1" value={form.rating} onChange={(e) => updateField('rating', e.target.value)} />
            <Input label="Jumlah Review" type="number" value={form.reviews} onChange={(e) => updateField('reviews', e.target.value)} />
            <Input label="Skin Types" value={form.skinTypes} onChange={(e) => updateField('skinTypes', e.target.value)} />
            <Input label="Concerns" value={form.concerns} onChange={(e) => updateField('concerns', e.target.value)} />
            <Input label="Ingredients" value={form.ingredients} onChange={(e) => updateField('ingredients', e.target.value)} />
            <Input label="Stok" type="number" value={form.stock} onChange={(e) => updateField('stock', e.target.value)} />
            <Input label="Nomor BPOM" placeholder="NA18211240001" value={form.bpomNumber} onChange={(e) => updateField('bpomNumber', e.target.value)} />
            <Select
              label="Status BPOM"
              value={form.bpomStatus}
              onChange={(e) => updateField('bpomStatus', e.target.value)}
              options={[
                { value: 'pending', label: 'Pending' },
                { value: 'verified', label: 'Verified' },
                { value: 'unverified', label: 'Unverified' },
              ]}
            />
            <Input
              label="Tanggal Verifikasi BPOM"
              type="date"
              value={form.bpomVerifiedAt}
              onChange={(e) => updateField('bpomVerifiedAt', e.target.value)}
            />

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-primary">Deskripsi</label>
              <textarea
                value={form.description}
                onChange={(e) => updateField('description', e.target.value)}
                rows={4}
                className="w-full rounded-lg border-2 border-neutral-200 px-4 py-3 outline-none transition-colors focus:border-primary"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-primary">How To Use</label>
              <textarea
                value={form.howToUse}
                onChange={(e) => updateField('howToUse', e.target.value)}
                rows={3}
                className="w-full rounded-lg border-2 border-neutral-200 px-4 py-3 outline-none transition-colors focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-3 md:col-span-2">
              <Button type="submit" size="lg" disabled={isSubmitting}>
                {isSubmitting ? 'Memvalidasi...' : 'Validasi Produk'}
              </Button>
              {status && (
                <p className="flex items-center gap-2 rounded border border-neutral-200 bg-background p-3 text-sm text-neutral-700">
                  <CheckCircle2 size={16} className="text-accent" />
                  {status}
                </p>
              )}
            </div>
          </form>
        </Card>
      </div>
    </main>
  );
}
