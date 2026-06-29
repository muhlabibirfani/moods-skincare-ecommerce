'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { RatingStars } from '@/components/ui/RatingStars';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Sarah A.',
    rating: 5,
    text: 'Produk Moods benar-benar mengubah rutinitas skincare saya. Kulit saya jadi lebih cerah dan halus!',
    image: '👩‍🦱',
  },
  {
    name: 'Lia M.',
    rating: 5,
    text: 'Akhirnya ketemu produk yang aman untuk kulit sensitif saya. Tidak perih dan hasil nyata dalam 2 minggu.',
    image: '👩',
  },
  {
    name: 'Dina R.',
    rating: 4.5,
    text: 'Packaging minimalisnya cantik banget. Produknya juga berkualitas dan tidak terasa mahal untuk hasilnya.',
    image: '👩‍🦲',
  },
];

export const TestimonialSection: React.FC = () => {
  return (
    <section className="bg-background py-16 md:py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center font-display text-4xl md:text-5xl font-bold text-primary mb-12">
          Apa Kata Pelanggan Kami
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-3xl">{testimonial.image}</span>
                  <div>
                    <p className="font-semibold text-primary">{testimonial.name}</p>
                    <RatingStars rating={testimonial.rating} size={16} />
                  </div>
                </div>
                <p className="text-neutral-700 italic">{testimonial.text}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
