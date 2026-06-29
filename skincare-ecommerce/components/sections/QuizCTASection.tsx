'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { motion } from 'framer-motion';

export const QuizCTASection: React.FC = () => {
  return (
    <section className="bg-white py-16 md:py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto text-center space-y-6 bg-gradient-to-r from-neutral-100 to-neutral-50 p-8 md:p-12 rounded-lg"
      >
        <h2 className="font-display text-3xl md:text-4xl font-bold text-primary">
          Temukan Routine Kulit Mu
        </h2>
        <p className="text-neutral-700 text-lg">
          Tidak tahu produk apa yang cocok untuk kulit Anda? Jawab 4 pertanyaan singkat dan dapatkan rekomendasi skincare routine yang personal.
        </p>
        <Link href="/quiz">
          <Button size="lg">Mulai Quiz Sekarang</Button>
        </Link>
      </motion.div>
    </section>
  );
};
