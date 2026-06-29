'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuthStore } from '@/lib/store';

const loginSchema = z.object({
  email: z.string().email('Email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
});

const registerSchema = loginSchema.extend({
  name: z.string().min(2, 'Nama minimal 2 karakter'),
});

type LoginFormValues = z.infer<typeof loginSchema>;
type RegisterFormValues = z.infer<typeof registerSchema>;
type AuthFormValues = LoginFormValues & Partial<Pick<RegisterFormValues, 'name'>>;

export function LoginForm() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const router = useRouter();
  const searchParams = useSearchParams();
  const login = useAuthStore((state) => state.login);
  const register = useAuthStore((state) => state.register);
  const redirectTo = searchParams.get('redirect') || '/account';

  const {
    register: registerField,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AuthFormValues>({
    resolver: zodResolver(mode === 'login' ? loginSchema : registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  });

  const switchMode = () => {
    setMode((current) => (current === 'login' ? 'register' : 'login'));
    reset();
  };

  const onSubmit = (values: AuthFormValues) => {
    if (mode === 'register') {
      register(values.name || 'Moods Customer', values.email, values.password);
    } else {
      login(values.email, values.password);
    }

    router.push(redirectTo);
  };

  return (
    <main className="min-h-screen bg-background px-4 py-12">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-[1fr_420px] md:items-center">
        <section className="space-y-5">
          <p className="text-sm font-semibold uppercase tracking-wide text-accent">Moods Account</p>
          <h1 className="font-display text-4xl font-bold text-primary md:text-5xl">
            Masuk untuk melihat pesanan dan wishlist.
          </h1>
          <p className="max-w-xl text-neutral-700">
            Simpan alamat, pantau riwayat pesanan, dan lanjutkan checkout lebih cepat. Untuk demo ini, akun dibuat
            secara lokal di browser dan siap diganti ke backend auth.
          </p>
        </section>

        <Card className="p-6 md:p-8">
          <div className="mb-6">
            <h2 className="font-display text-3xl font-bold text-primary">
              {mode === 'login' ? 'Login' : 'Daftar Akun'}
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              {mode === 'login' ? 'Gunakan email dan password demo.' : 'Buat akun customer baru.'}
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {mode === 'register' && (
              <Input
                label="Nama Lengkap"
                placeholder="Contoh: John Doe"
                autoComplete="name"
                error={errors.name?.message}
                {...registerField('name')}
              />
            )}

            <Input
              label="Email"
              type="email"
              placeholder="email@example.com"
              autoComplete="email"
              error={errors.email?.message}
              {...registerField('email')}
            />

            <Input
              label="Password"
              type="password"
              placeholder="Minimal 6 karakter"
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              error={errors.password?.message}
              {...registerField('password')}
            />

            <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
              {mode === 'login' ? 'Masuk' : 'Buat Akun'}
            </Button>
          </form>

          <div className="mt-6 space-y-3 text-center text-sm text-neutral-600">
            <button type="button" onClick={switchMode} className="font-semibold text-primary hover:text-accent">
              {mode === 'login' ? 'Belum punya akun? Daftar' : 'Sudah punya akun? Login'}
            </button>
            <p>
              Lanjut belanja tanpa login?{' '}
              <Link href="/products" className="font-semibold text-primary hover:text-accent">
                Kembali ke shop
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </main>
  );
}
