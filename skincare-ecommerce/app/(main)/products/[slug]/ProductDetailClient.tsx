'use client';

import React, { useState } from 'react';
import { Product, publicProducts } from '@/lib/data';
import { useAuthStore, useCartStore, useWishlistStore } from '@/lib/store';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { RatingStars } from '@/components/ui/RatingStars';
import { ProductImage } from '@/components/ui/ProductImage';
import { formatCurrency, getBPOMVerificationURL } from '@/lib/utils';
import Link from 'next/link';
import { Heart, Share2, ChevronLeft, CheckCircle2, AlertTriangle } from 'lucide-react';

interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const user = useAuthStore((state) => state.user);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'ingredients' | 'how-to-use' | 'reviews'>(
    'description'
  );
  const addItem = useCartStore((state) => state.addItem);
  const wishlisted = useWishlistStore((state) => state.isInWishlist(product.id));
  const toggleWishlist = useWishlistStore((state) => state.addItem);
  const removeWishlist = useWishlistStore((state) => state.removeItem);

  const relatedProducts = publicProducts
    .filter((item) => product.pairsWith?.includes(item.id))
    .slice(0, 3);

  const handleAddToCart = () => {
    addItem(product, quantity);
    alert('Produk ditambahkan ke keranjang!');
  };

  const handleBuyNow = () => {
    addItem(product, quantity);
    window.location.href = '/checkout';
  };

  const handleWishlist = () => {
    if (!user) {
      window.location.href = `/login?redirect=/products/${product.id}`;
      return;
    }

    if (wishlisted) {
      removeWishlist(product.id);
      return;
    }

    toggleWishlist(product.id);
  };

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <Link href="/products" className="flex items-center gap-2 text-neutral-600 hover:text-primary mb-8 transition-colors">
          <ChevronLeft size={18} />
          Kembali ke Produk
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="space-y-4">
            <ProductImage product={product} priority sizes="(min-width: 768px) 50vw, 100vw" />
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((i) => (
                <button
                  type="button"
                  key={i}
                  className="relative aspect-square overflow-hidden rounded border border-neutral-200 transition-opacity hover:opacity-80"
                  aria-label={`Lihat foto ${i} untuk ${product.name}`}
                >
                  <ProductImage product={product} className="h-full" sizes="25vw" />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              {product.badge && <Badge variant={product.badge}>{product.badge}</Badge>}
              <Badge variant="new">
                BPOM Terdaftar
              </Badge>
            </div>

            <div>
              <h1 className="font-display text-4xl font-bold text-primary mb-2">{product.name}</h1>
              <p className="text-lg text-neutral-700">{product.tagline}</p>
            </div>

            <div className="flex items-center gap-3">
              <RatingStars rating={product.rating} size={20} />
              <span className="text-neutral-600">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            <div className="border-t border-b border-neutral-200 py-6">
              <p className="text-3xl font-bold text-accent">{formatCurrency(product.price)}</p>
            </div>

            <div>
              <p className="font-semibold text-primary mb-2">Cocok untuk:</p>
              <div className="flex gap-2 flex-wrap">
                {product.skinTypes.map((type) => (
                  <Badge key={type} variant="skintype">
                    {type}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <p className="font-semibold text-primary mb-2">Untuk mengatasi:</p>
              <div className="flex gap-2 flex-wrap">
                {product.concerns.map((concern) => (
                  <Badge key={concern} variant="new">
                    {concern}
                  </Badge>
                ))}
              </div>
            </div>

            <p className="text-sm text-neutral-600">
              {product.stock > 5 ? 'In Stock' : product.stock > 0 ? `Tinggal ${product.stock} produk` : 'Out of Stock'}
            </p>

            <div className="space-y-3 pt-4">
              <div className="flex items-center gap-4 mb-4">
                <label className="font-semibold text-primary">Jumlah:</label>
                <div className="flex items-center border border-neutral-300 rounded">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-2 hover:bg-neutral-100">
                    -
                  </button>
                  <span className="px-4 py-2">{quantity}</span>
                  <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} className="px-3 py-2 hover:bg-neutral-100">
                    +
                  </button>
                </div>
              </div>

              <div className="flex gap-3">
                <Button size="lg" className="flex-1" onClick={handleAddToCart} disabled={product.stock === 0}>
                  Tambah ke Keranjang
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  className="flex-1"
                  onClick={handleBuyNow}
                  disabled={product.stock === 0}
                >
                  Buy Now
                </Button>
                <Button variant="outline" size="lg" onClick={handleWishlist} aria-label="Tambah ke wishlist">
                  <Heart size={20} fill={wishlisted ? 'currentColor' : 'none'} />
                </Button>
                <Button variant="outline" size="lg" aria-label="Bagikan produk">
                  <Share2 size={20} />
                </Button>
              </div>
            </div>

            {!user && (
              <div className="rounded-lg border border-neutral-200 bg-background p-4 text-sm text-neutral-700">
                Guest checkout tersedia. Login hanya diperlukan untuk menyimpan wishlist dan riwayat akun.
              </div>
            )}

            <div className="bg-neutral-50 p-4 rounded space-y-3">
              <p className="font-semibold text-primary text-sm flex items-center gap-2">
                <CheckCircle2 size={16} /> Dermatologically Tested
              </p>
              <p className="font-semibold text-primary text-sm flex items-center gap-2">
                <CheckCircle2 size={16} /> Cruelty-Free
              </p>
              <p className="font-semibold text-primary text-sm flex items-center gap-2">
                <CheckCircle2 size={16} /> BPOM Approved
              </p>
              <div className="border-t border-neutral-200 pt-3 mt-3">
                <p className="text-xs text-neutral-600 mb-2">
                  Nomor BPOM: <span className="font-mono font-bold text-primary">{product.bpomNumber}</span>
                </p>
                <a
                  href={getBPOMVerificationURL()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:text-primary transition-colors"
                >
                  Cek Keaslian di BPOM
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg overflow-hidden">
          <div className="border-b border-neutral-200 flex gap-8 px-6 overflow-x-auto">
            {(['description', 'ingredients', 'how-to-use', 'reviews'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-2 font-semibold border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab ? 'border-accent text-accent' : 'border-transparent text-neutral-600 hover:text-primary'
                }`}
              >
                {tab === 'description' ? 'Deskripsi' : tab === 'ingredients' ? 'Ingredients' : tab === 'how-to-use' ? 'How to Use' : 'Reviews'}
              </button>
            ))}
          </div>

          <div className="p-6">
            {activeTab === 'description' && <p className="text-neutral-700">{product.description}</p>}

            {activeTab === 'ingredients' && (
              <div>
                <h3 className="font-semibold text-primary mb-3">Key Ingredients:</h3>
                <ul className="space-y-2">
                  {product.ingredients.map((ingredient) => (
                    <li key={ingredient} className="text-neutral-700">
                      {ingredient}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'how-to-use' && (
              <div className="space-y-4">
                <p className="text-neutral-700">{product.howToUse}</p>
                <div className="flex gap-3 rounded-lg border border-neutral-200 bg-background p-4 text-sm text-neutral-700">
                  <AlertTriangle size={18} className="mt-0.5 shrink-0 text-accent" />
                  <p>
                    Lakukan patch test 24 jam sebelum pemakaian pertama. Hentikan pemakaian jika muncul iritasi dan
                    konsultasikan dengan profesional kesehatan bila diperlukan.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                <p className="rounded-lg bg-background p-4 text-sm text-neutral-700">
                  Hasil dapat berbeda pada tiap individu.
                </p>
                {product.reviews_list?.map((review) => (
                  <div key={review.id} className="border-b border-neutral-200 pb-4 last:border-b-0">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-200 text-sm font-semibold text-primary">
                        {review.author.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-primary">{review.author}</p>
                        <RatingStars rating={review.rating} size={14} />
                      </div>
                    </div>
                    <p className="text-neutral-700">{review.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display text-3xl font-bold text-primary mb-8">Produk yang Cocok Dipasangkan</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <Card key={relatedProduct.id} className="h-full flex flex-col">
                  <ProductImage product={relatedProduct} className="mb-4 h-48" />
                  <h3 className="font-semibold text-primary mb-2">{relatedProduct.name}</h3>
                  <p className="text-accent font-bold mb-4">{formatCurrency(relatedProduct.price)}</p>
                  <Link href={`/products/${relatedProduct.id}`} className="mt-auto">
                    <Button variant="outline" size="sm" className="w-full">
                      Lihat Detail
                    </Button>
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
