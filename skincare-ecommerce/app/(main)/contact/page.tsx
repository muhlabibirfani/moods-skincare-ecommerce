'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Pesan gagal dikirim.');
      }

      setStatusMessage('Pesan Anda sudah diterima. Kami akan segera merespons.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setStatusMessage(error instanceof Error ? error.message : 'Pesan gagal dikirim.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen py-12 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-primary mb-12">Hubungi Kami</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="space-y-4">
              <div className="flex gap-4">
                <Mail className="text-accent flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-primary mb-1">Email</h3>
                  <p className="text-neutral-600">hello@moods.co.id</p>
                  <p className="text-neutral-600">support@moods.co.id</p>
                </div>
              </div>
            </Card>

            <Card className="space-y-4">
              <div className="flex gap-4">
                <Phone className="text-accent flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-primary mb-1">Telepon</h3>
                  <p className="text-neutral-600">+62 21 XXXX XXXX</p>
                  <p className="text-xs text-neutral-500 mt-1">Senin - Jumat, 09:00 - 18:00 WIB</p>
                </div>
              </div>
            </Card>

            <Card className="space-y-4">
              <div className="flex gap-4">
                <MapPin className="text-accent flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-primary mb-1">Alamat</h3>
                  <p className="text-neutral-600">Jakarta Selatan, DKI Jakarta</p>
                </div>
              </div>
            </Card>

            {/* Social Media */}
            <Card className="space-y-4">
              <h3 className="font-semibold text-primary">Follow Kami</h3>
              <div className="flex gap-4">
                <a href="#" className="p-3 bg-neutral-100 hover:bg-accent hover:text-white rounded-lg transition-all">
                  <Instagram size={20} />
                </a>
                <a href="#" className="p-3 bg-neutral-100 hover:bg-accent hover:text-white rounded-lg transition-all">
                  <Facebook size={20} />
                </a>
                <a href="#" className="p-3 bg-neutral-100 hover:bg-accent hover:text-white rounded-lg transition-all">
                  <Twitter size={20} />
                </a>
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="p-6 md:p-8">
            <h2 className="font-semibold text-2xl text-primary mb-6">Kirim Pesan</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Nama"
                placeholder="Nama Anda"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />

              <Input
                label="Email"
                type="email"
                placeholder="email@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />

              <Input
                label="Subjek"
                placeholder="Subjek pesan"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                required
              />

              <div>
                <label className="block text-sm font-semibold text-primary mb-2">Pesan</label>
                <textarea
                  placeholder="Tulis pesan Anda di sini..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border-2 border-neutral-200 rounded-lg focus:outline-none focus:border-primary transition-colors resize-none"
                />
              </div>

              <Button type="submit" size="lg" className="w-full">
                {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
              </Button>

              {statusMessage && (
                <p className="rounded border border-neutral-200 bg-background p-3 text-sm text-neutral-700">
                  {statusMessage}
                </p>
              )}
            </form>
          </Card>
        </div>
      </div>
    </main>
  );
}
