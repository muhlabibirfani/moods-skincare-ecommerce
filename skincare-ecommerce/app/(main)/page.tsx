import React from 'react';
import { HeroSection } from '@/components/sections/HeroSection';
import { ShopByConcern } from '@/components/sections/ShopByConcern';
import { BestSellerSection } from '@/components/sections/BestSellerSection';
import { QuizCTASection } from '@/components/sections/QuizCTASection';
import { TestimonialSection } from '@/components/sections/TestimonialSection';

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <ShopByConcern />
      <BestSellerSection />
      <QuizCTASection />
      <TestimonialSection />
    </main>
  );
}
