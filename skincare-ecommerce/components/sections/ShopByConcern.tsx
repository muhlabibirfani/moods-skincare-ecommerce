'use client';

import React from 'react';
import { concerns } from '@/lib/data';
import { Card } from '@/components/ui/Card';
import { Zap, Droplet, Star, Sun, Circle } from 'lucide-react';

const iconMap: { [key: string]: React.ReactNode } = {
  Zap: <Zap className="w-12 h-12 text-accent" />,
  Droplet: <Droplet className="w-12 h-12 text-accent" />,
  Star: <Star className="w-12 h-12 text-accent" />,
  Sun: <Sun className="w-12 h-12 text-accent" />,
  Circle: <Circle className="w-12 h-12 text-accent" />,
};

export const ShopByConcern: React.FC = () => {
  return (
    <section className="bg-white py-16 md:py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center font-display text-4xl md:text-5xl font-bold text-primary mb-12">
          Belanja Berdasarkan Concern
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {concerns.map((concern) => (
            <Card key={concern.id} className="text-center hover:scale-105 transition-transform cursor-pointer">
              <div className="flex justify-center mb-4">
                {iconMap[concern.icon]}
              </div>
              <h3 className="font-semibold text-primary text-sm md:text-base">{concern.label}</h3>
              <p className="text-xs text-neutral-600 mt-1">Produk pilihan</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
