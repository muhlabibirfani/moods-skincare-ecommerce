'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ProductImage } from '@/components/ui/ProductImage';
import { publicProducts, skinTypes, concerns, budgetRanges } from '@/lib/data';
import { getProductRecommendations, formatCurrency } from '@/lib/utils';
import { useCartStore } from '@/lib/store';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

const quizQuestions = [
  {
    id: 1,
    question: 'Apa jenis kulit Anda?',
    type: 'skinType',
    options: skinTypes,
  },
  {
    id: 2,
    question: 'Apa concern kulit utama Anda?',
    type: 'concern',
    options: concerns,
  },
  {
    id: 3,
    question: 'Level routine skincare Anda saat ini?',
    type: 'routineLevel',
    options: [
      { id: 'beginner', label: 'Baru Mulai' },
      { id: 'basic', label: 'Basic (2-3 produk)' },
      { id: 'complete', label: 'Lengkap (5+ produk)' },
    ],
  },
  {
    id: 4,
    question: 'Budget per produk Anda?',
    type: 'budget',
    options: budgetRanges,
  },
];

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  const [showResults, setShowResults] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const handleAnswer = (value: string) => {
    const question = quizQuestions[currentQuestion];
    setAnswers({ ...answers, [question.type]: value });

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleBack = () => {
    setCurrentQuestion(Math.max(0, currentQuestion - 1));
  };

  const handleReset = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
  };

  // Get recommendations
  const recommendedProductIds = getProductRecommendations(
    answers.skinType || 'combination',
    answers.concern || 'dull',
    budgetRanges.find((range) => range.id === answers.budget)?.max || 250000
  );
  const recommendedProducts = publicProducts.filter((p) => recommendedProductIds.includes(p.id));

  const handleAddAllToCart = () => {
    recommendedProducts.forEach((product) => {
      addItem(product, 1);
    });
    alert('Semua produk ditambahkan ke keranjang!');
  };

  if (showResults) {
    return (
      <main className="min-h-screen py-12 px-4 bg-background">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary mb-4">
              Routine Kulit Anda! ✨
            </h1>
            <p className="text-neutral-700 text-lg">
              Berdasarkan jawaban Anda, inilah produk yang kami rekomendasikan:
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {recommendedProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="flex flex-col h-full">
                  <ProductImage product={product} className="mb-4 h-48" />
                  <h3 className="font-semibold text-primary text-lg mb-2">{product.name}</h3>
                  <p className="text-sm text-neutral-600 mb-3">{product.tagline}</p>
                  <p className="text-lg font-bold text-accent mb-4">{formatCurrency(product.price)}</p>
                  <Link href={`/products/${product.id}`} className="mt-auto">
                    <Button variant="outline" size="sm" className="w-full">
                      Lihat Detail Produk
                    </Button>
                  </Link>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="flex gap-4 flex-col sm:flex-row">
            <Button size="lg" className="flex-1" onClick={handleAddAllToCart}>
              Tambahkan Semua ke Keranjang
            </Button>
            <Button size="lg" variant="outline" className="flex-1" onClick={handleReset}>
              Ulangi Quiz
            </Button>
          </div>
        </div>
      </main>
    );
  }

  const question = quizQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  return (
    <main className="min-h-screen py-12 px-4 bg-background">
      <div className="max-w-2xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-2">
            <p className="text-sm font-semibold text-primary">
              Pertanyaan {currentQuestion + 1} dari {quizQuestions.length}
            </p>
            <p className="text-sm text-neutral-600">{Math.round(progress)}%</p>
          </div>
          <div className="w-full bg-neutral-200 rounded-full h-2">
            <motion.div
              className="bg-accent h-2 rounded-full"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Question */}
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="space-y-8"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary text-center">
            {question.question}
          </h2>

          {/* Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {question.options.map((option) => (
              <button
                key={option.id}
                onClick={() => handleAnswer(option.id)}
                className="p-4 border-2 border-neutral-200 rounded-lg hover:border-accent hover:bg-accent hover:bg-opacity-5 transition-all text-left group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 border-2 border-neutral-300 rounded-full group-hover:border-accent transition-colors" />
                  <div>
                    <p className="font-semibold text-primary group-hover:text-accent transition-colors">
                      {option.label}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex gap-4 pt-8">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentQuestion === 0}
              className="flex-1"
            >
              ← Kembali
            </Button>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
