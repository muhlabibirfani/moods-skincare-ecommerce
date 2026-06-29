'use client';

import React from 'react';
import Link from 'next/link';
import { publicProducts } from '@/lib/data';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { RatingStars } from '@/components/ui/RatingStars';
import { Button } from '@/components/ui/Button';
import { ProductImage } from '@/components/ui/ProductImage';
import { formatCurrency } from '@/lib/utils';
import { motion } from 'framer-motion';

export const BestSellerSection: React.FC = () => {
  const bestSellers = publicProducts.filter((p) => p.badge === 'bestseller').slice(0, 4);

  return (
    <section className="bg-background py-16 md:py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center font-display text-4xl md:text-5xl font-bold text-primary mb-12">
          Best Sellers
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full flex flex-col hover:shadow-lg transition-shadow">
                {/* Product Image */}
                <div className="relative mb-4">
                  <ProductImage product={product} className="h-48" />
                  {product.badge && (
                    <div className="absolute top-3 right-3">
                      <Badge variant={product.badge}>{product.badge}</Badge>
                    </div>
                  )}
                  {product.bpomStatus === 'verified' && (
                    <div className="absolute top-3 left-3">
                      <Badge variant="new">
                        BPOM ✓
                      </Badge>
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <h3 className="font-semibold text-primary text-lg mb-1">{product.name}</h3>
                <p className="text-sm text-neutral-600 mb-3">{product.tagline}</p>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-3">
                  <RatingStars rating={product.rating} size={14} />
                  <span className="text-xs text-neutral-600">({product.reviews})</span>
                </div>

                {/* Price */}
                <p className="text-lg font-bold text-accent mb-4">{formatCurrency(product.price)}</p>

                {/* Stock */}
                <p className="text-xs text-neutral-600 mb-4">
                  {product.stock > 5 ? 'In Stock' : `Tinggal ${product.stock}`}
                </p>

                {/* Button */}
                <Link href={`/products/${product.id}`} className="mt-auto">
                  <Button variant="outline" size="sm" className="w-full">
                    Lihat Detail
                  </Button>
                </Link>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
