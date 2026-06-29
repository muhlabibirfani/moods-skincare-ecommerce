'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Instagram, Facebook, Twitter } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNewsletterSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('');

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Email gagal didaftarkan.');
      }

      setEmail('');
      setStatus('Email berhasil didaftarkan.');
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Email gagal didaftarkan.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-primary text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl font-bold mb-4">Moods</h3>
            <p className="text-sm text-gray-300">Premium skincare untuk kulit Indonesia.</p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/products" className="hover:underline">
                  Semua Produk
                </Link>
              </li>
              <li>
                <Link href="/quiz" className="hover:underline">
                  Skin Quiz
                </Link>
              </li>
              <li>
                <Link href="/products?sort=rating" className="hover:underline">
                  Best Sellers
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Perusahaan</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:underline">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:underline">
                  Hubungi Kami
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:underline">
                  Kebijakan Privasi
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:underline">
                  Syarat & Ketentuan
                </Link>
              </li>
              <li>
                <Link href="/returns" className="hover:underline">
                  Retur & Refund
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-4">Newsletter</h4>
            <form onSubmit={handleNewsletterSignup} className="space-y-2">
              <input
                type="email"
                placeholder="Email Anda"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 bg-white text-primary rounded text-sm"
                required
              />
              <Button type="submit" variant="secondary" size="sm" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? 'Mendaftar...' : 'Subscribe'}
              </Button>
              {status && <p className="text-xs text-gray-300">{status}</p>}
            </form>
          </div>
        </div>

        {/* Social & Payment */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex gap-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                <Instagram size={20} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                <Facebook size={20} />
              </a>
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                <Twitter size={20} />
              </a>
            </div>
            <div className="text-center text-sm text-gray-300">
              <p>© 2024 Moods Skincare. All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
