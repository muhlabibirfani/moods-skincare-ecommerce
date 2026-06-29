'use client';

import Image from 'next/image';
import { Product } from '@/lib/data';

interface ProductImageProps {
  product: Product;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export function ProductImage({
  product,
  className = 'aspect-square',
  priority = false,
  sizes = '(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw',
}: ProductImageProps) {
  return (
    <div className={`relative overflow-hidden rounded-lg bg-neutral-200 ${className}`}>
      <Image
        src={product.image}
        alt={`${product.name} - ${product.tagline}`}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover transition-transform duration-500 hover:scale-105"
      />
    </div>
  );
}
