'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ShoppingBag, Heart, Search, User } from 'lucide-react';
import { useAuthStore, useCartStore } from '@/lib/store';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const cartItems = useCartStore((state) => state.getTotalItems());
  const user = useAuthStore((state) => state.user);

  return (
    <nav className="sticky top-0 bg-background border-b border-neutral-200 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="font-display text-2xl md:text-3xl font-bold text-primary">
            Moods
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            <Link href="/products" className="text-primary hover:text-accent transition-colors">
              Shop
            </Link>
            <Link href="/quiz" className="text-primary hover:text-accent transition-colors">
              Quiz
            </Link>
            <Link href="/about" className="text-primary hover:text-accent transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-primary hover:text-accent transition-colors">
              Contact
            </Link>
            <Link href="/admin/products" className="text-primary hover:text-accent transition-colors">
              Admin
            </Link>
          </div>

          {/* Right Icons */}
          <div className="flex gap-4 items-center">
            <Link
              href="/products"
              className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
              aria-label="Cari produk"
            >
              <Search size={20} className="text-primary" />
            </Link>
            <Link
              href="/cart"
              className="relative p-2 hover:bg-neutral-100 rounded-lg transition-colors"
              aria-label="Keranjang"
            >
              <ShoppingBag size={20} className="text-primary" />
              {cartItems > 0 && (
                <span className="absolute top-0 right-0 bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItems}
                </span>
              )}
            </Link>
            <Link
              href={user ? '/account#wishlist' : '/login?redirect=/account'}
              className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
              aria-label={user ? 'Wishlist' : 'Login untuk wishlist'}
            >
              <Heart size={20} className="text-primary" />
            </Link>
            <Link
              href={user ? '/account' : '/login'}
              className="hidden sm:flex items-center gap-2 p-2 hover:bg-neutral-100 rounded-lg transition-colors"
              aria-label={user ? 'Akun saya' : 'Login'}
            >
              <User size={20} className="text-primary" />
              <span className="hidden lg:inline text-sm font-semibold text-primary">
                {user ? user.name.split(' ')[0] : 'Login'}
              </span>
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 hover:bg-neutral-100 rounded-lg transition-colors"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-neutral-200">
            <Link href="/products" className="block px-4 py-2 text-primary hover:bg-neutral-100">
              Shop
            </Link>
            <Link href="/quiz" className="block px-4 py-2 text-primary hover:bg-neutral-100">
              Quiz
            </Link>
            <Link href="/about" className="block px-4 py-2 text-primary hover:bg-neutral-100">
              About
            </Link>
            <Link href="/contact" className="block px-4 py-2 text-primary hover:bg-neutral-100">
              Contact
            </Link>
            <Link href="/admin/products" className="block px-4 py-2 text-primary hover:bg-neutral-100">
              Admin
            </Link>
            <Link href={user ? '/account' : '/login'} className="block px-4 py-2 text-primary hover:bg-neutral-100">
              {user ? 'Akun Saya' : 'Login'}
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};
