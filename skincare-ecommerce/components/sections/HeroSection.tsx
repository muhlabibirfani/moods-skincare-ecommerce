'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';

export const HeroSection: React.FC = () => {
  return (
    <section className="bg-background min-h-screen flex items-center justify-center px-4">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary">
            Clean Beauty untuk Kulit Sehat
          </h1>
          <p className="text-lg text-neutral-700">
            Skincare premium dengan bahan-bahan alami yang diformulasikan khusus untuk iklim tropis.
          </p>
          <div className="flex gap-4 pt-4">
            <Link href="/products">
              <Button size="lg">Shop Now</Button>
            </Link>
            <Link href="/quiz">
              <Button variant="outline" size="lg">
                Temukan Routine Mu
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative h-96 md:h-full min-h-96 overflow-hidden rounded-lg bg-neutral-200"
        >
          <Image
            src="https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=1600&h=1200&fit=crop"
            alt="Skincare products arranged in soft natural light"
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
};
