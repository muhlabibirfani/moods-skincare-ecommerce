'use client';

import React, { useState, useMemo } from 'react';
import { publicProducts, skinTypes, budgetRanges, concerns } from '@/lib/data';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { RatingStars } from '@/components/ui/RatingStars';
import { ProductImage } from '@/components/ui/ProductImage';
import { formatCurrency } from '@/lib/utils';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function ProductsPage() {
  const [selectedSkinType, setSelectedSkinType] = useState<string>('');
  const [selectedConcern, setSelectedConcern] = useState<string>('');
  const [selectedIngredient, setSelectedIngredient] = useState<string>('');
  const [priceRange, setPriceRange] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('default');

  const ingredientOptions = useMemo(
    () =>
      Array.from(new Set(publicProducts.flatMap((product) => product.ingredients))).sort((a, b) =>
        a.localeCompare(b)
      ),
    []
  );

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    let result = [...publicProducts];

    if (selectedSkinType) {
      result = result.filter((p) => p.skinTypes.includes(selectedSkinType) || p.skinTypes.includes('all'));
    }

    if (selectedConcern) {
      result = result.filter((p) => p.concerns.includes(selectedConcern));
    }

    if (priceRange) {
      const range = budgetRanges.find((r) => r.id === priceRange);
      if (range) {
        result = result.filter((p) => p.price >= range.min && p.price <= range.max);
      }
    }

    if (selectedIngredient) {
      result = result.filter((p) => p.ingredients.includes(selectedIngredient));
    }

    // Sorting
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [selectedSkinType, selectedConcern, selectedIngredient, priceRange, sortBy]);

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-primary mb-12">Semua Produk</h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filter */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg space-y-6 h-fit sticky top-24">
              <div>
                <h3 className="font-semibold text-primary mb-3">Jenis Kulit</h3>
                <div className="space-y-2">
                  {skinTypes.map((type) => (
                    <label key={type.id} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedSkinType === type.id}
                        onChange={() => setSelectedSkinType(selectedSkinType === type.id ? '' : type.id)}
                        className="w-4 h-4"
                      />
                      <span className="text-sm">{type.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-primary mb-3">Concern</h3>
                <div className="space-y-2">
                  {concerns.map((concern) => (
                    <label key={concern.id} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedConcern === concern.id}
                        onChange={() => setSelectedConcern(selectedConcern === concern.id ? '' : concern.id)}
                        className="w-4 h-4"
                      />
                      <span className="text-sm">{concern.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-primary mb-3">Harga</h3>
                <div className="space-y-2">
                  {budgetRanges.map((range) => (
                    <label key={range.id} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="price"
                        value={range.id}
                        checked={priceRange === range.id}
                        onChange={() => setPriceRange(range.id)}
                        className="w-4 h-4"
                      />
                      <span className="text-sm">{range.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-primary mb-3">Ingredient</h3>
                <select
                  value={selectedIngredient}
                  onChange={(e) => setSelectedIngredient(e.target.value)}
                  className="w-full px-3 py-2 border border-neutral-200 rounded text-sm"
                >
                  <option value="">Semua Ingredient</option>
                  {ingredientOptions.map((ingredient) => (
                    <option key={ingredient} value={ingredient}>
                      {ingredient}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <h3 className="font-semibold text-primary mb-3">Sorting</h3>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3 py-2 border border-neutral-200 rounded text-sm"
                >
                  <option value="default">Default</option>
                  <option value="price-asc">Termurah</option>
                  <option value="price-desc">Termahal</option>
                  <option value="rating">Rating Tertinggi</option>
                </select>
              </div>

              <Button
                variant="outline"
                size="sm"
                className="w-full"
                onClick={() => {
                  setSelectedSkinType('');
                  setSelectedConcern('');
                  setSelectedIngredient('');
                  setPriceRange('');
                  setSortBy('default');
                }}
              >
                Reset Filter
              </Button>
            </div>
          </div>

          {/* Product Grid */}
          <div className="lg:col-span-3">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-neutral-600 text-lg">Tidak ada produk yang cocok dengan filter Anda.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                  >
                    <Card className="h-full flex flex-col">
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

                      {/* Skin Types */}
                      <div className="flex gap-2 flex-wrap mb-4">
                        {product.skinTypes.slice(0, 2).map((type) => (
                          <Badge key={type} variant="skintype" className="text-xs">
                            {type}
                          </Badge>
                        ))}
                      </div>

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
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
