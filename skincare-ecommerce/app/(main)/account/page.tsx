'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import Link from 'next/link';
import { useAuthStore, useOrderStore, useWishlistStore } from '@/lib/store';
import { formatCurrency } from '@/lib/utils';
import { publicProducts } from '@/lib/data';

const statusLabels: Record<string, string> = {
  processing: 'Diproses',
  awaiting_payment: 'Menunggu Pembayaran',
  paid: 'Dibayar',
  shipped: 'Dalam Pengiriman',
  delivered: 'Diterima',
};

export default function AccountPage() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const updateProfile = useAuthStore((state) => state.updateProfile);
  const logout = useAuthStore((state) => state.logout);
  const orders = useOrderStore((state) => state.orders);
  const wishlistIds = useWishlistStore((state) => state.items);
  const wishlistItems = publicProducts.filter((product) => wishlistIds.includes(product.id));
  const [isEditingProfile, setIsEditingProfile] = React.useState(false);
  const [profileForm, setProfileForm] = React.useState({
    name: user?.name || '',
    email: user?.email || '',
  });
  const [addresses, setAddresses] = React.useState([
    {
      id: 'home',
      label: 'Rumah',
      detail: 'Kabupaten Lamongan, Jawa Timur 62211',
    },
  ]);
  const [newAddress, setNewAddress] = React.useState({ label: '', detail: '' });

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const saveProfile = () => {
    if (!profileForm.name.trim() || !profileForm.email.trim()) return;
    updateProfile({
      name: profileForm.name.trim(),
      email: profileForm.email.trim(),
    });
    setIsEditingProfile(false);
  };

  const addAddress = () => {
    if (!newAddress.label.trim() || !newAddress.detail.trim()) return;

    setAddresses((current) => [
      ...current,
      {
        id: `${Date.now()}`,
        label: newAddress.label.trim(),
        detail: newAddress.detail.trim(),
      },
    ]);
    setNewAddress({ label: '', detail: '' });
  };

  if (!user) {
    return (
      <main className="min-h-screen py-12 px-4 bg-background">
        <div className="max-w-3xl mx-auto">
          <Card className="p-8 text-center">
            <h1 className="font-display text-4xl font-bold text-primary mb-4">Masuk ke Akun</h1>
            <p className="text-neutral-700 mb-6">
              Login untuk melihat profil, riwayat pesanan, wishlist, dan alamat tersimpan.
            </p>
            <Link href="/login?redirect=/account">
              <Button size="lg">Login / Daftar</Button>
            </Link>
          </Card>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen py-12 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-primary mb-12">Akun Saya</h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <Card className="p-6 h-fit sticky top-24 space-y-4">
              <div>
                <p className="text-sm text-neutral-600">Nama</p>
                <p className="font-semibold text-primary">{user.name}</p>
              </div>

              <div>
                <p className="text-sm text-neutral-600">Email</p>
                <p className="font-semibold text-primary text-sm break-words">{user.email}</p>
              </div>

              <div>
                <p className="text-sm text-neutral-600">Member Sejak</p>
                <p className="font-semibold text-primary">{new Date(user.joinDate).toLocaleDateString('id-ID')}</p>
              </div>

              <div className="space-y-2">
                <Button variant="outline" size="sm" className="w-full" onClick={() => setIsEditingProfile(true)}>
                  Edit Profil
                </Button>
                <Button variant="outline" size="sm" className="w-full">
                  Ubah Password
                </Button>
                <Button variant="outline" size="sm" className="w-full" onClick={handleLogout}>
                  Logout
                </Button>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-3">
            <Card className="p-6 md:p-8">
              <h2 className="font-semibold text-2xl text-primary mb-6">Riwayat Pesanan</h2>

              {orders.length === 0 ? (
                <div className="py-8 text-center">
                  <p className="text-neutral-600">Anda belum memiliki pesanan.</p>
                  <Link href="/products" className="mt-4 inline-block">
                    <Button variant="outline" size="sm">Mulai Belanja</Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div
                      key={order.orderNumber}
                      className="flex flex-col gap-4 p-4 border border-neutral-200 rounded-lg hover:border-accent transition-colors md:flex-row md:items-center md:justify-between"
                    >
                      <div>
                        <p className="font-semibold text-primary">{order.orderNumber}</p>
                        <p className="text-sm text-neutral-600">
                          {new Date(order.createdAt).toLocaleDateString('id-ID')} -{' '}
                          {order.items.reduce((total, item) => total + item.quantity, 0)} produk
                        </p>
                        <p className="mt-1 text-xs text-neutral-500">
                          {order.items.map((item) => item.name).slice(0, 2).join(', ')}
                          {order.items.length > 2 ? ' +' + (order.items.length - 2) : ''}
                        </p>
                      </div>

                      <div className="md:text-right">
                        <p className="font-bold text-accent">{formatCurrency(order.totals.grandTotal)}</p>
                        <p
                          className={`text-xs font-semibold ${
                            order.status === 'delivered' ? 'text-green-600' : 'text-blue-600'
                          }`}
                        >
                          {statusLabels[order.status] || order.status}
                        </p>
                      </div>

                      <Link href="/order-confirmation">
                        <Button variant="outline" size="sm">Detail</Button>
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            <Card className="p-6 md:p-8 mt-8" id="wishlist">
              <h2 className="font-semibold text-2xl text-primary mb-6">Wishlist Saya</h2>
              {wishlistItems.length === 0 ? (
                <p className="text-neutral-600 text-center py-8">Wishlist Anda kosong.</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {wishlistItems.map((item) => (
                    <div key={item.id} className="rounded-lg border border-neutral-200 p-4">
                      <p className="font-semibold text-primary">{item.name}</p>
                      <p className="text-sm text-neutral-600">{formatCurrency(item.price)}</p>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            <Card className="p-6 md:p-8 mt-8">
              <h2 className="font-semibold text-2xl text-primary mb-6">Alamat Tersimpan</h2>
              <div className="space-y-4">
                {addresses.map((address) => (
                  <div key={address.id} className="p-4 border border-neutral-200 rounded-lg">
                    <p className="font-semibold text-primary mb-2">{address.label}</p>
                    <p className="text-sm text-neutral-600">{address.detail}</p>
                    <div className="flex gap-2 mt-3">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setAddresses((current) => current.filter((item) => item.id !== address.id))}
                      >
                        Hapus
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 grid gap-3 md:grid-cols-[160px_1fr_auto]">
                <Input
                  label="Label"
                  value={newAddress.label}
                  onChange={(event) => setNewAddress((current) => ({ ...current, label: event.target.value }))}
                />
                <Input
                  label="Alamat"
                  value={newAddress.detail}
                  onChange={(event) => setNewAddress((current) => ({ ...current, detail: event.target.value }))}
                />
                <div className="flex items-end">
                  <Button variant="outline" size="sm" onClick={addAddress} className="w-full">
                    Tambah
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {isEditingProfile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary/40 px-4">
          <Card className="w-full max-w-md p-6">
            <h2 className="mb-5 font-display text-3xl font-bold text-primary">Edit Profil</h2>
            <div className="space-y-4">
              <Input
                label="Nama"
                value={profileForm.name}
                onChange={(event) => setProfileForm((current) => ({ ...current, name: event.target.value }))}
              />
              <Input
                label="Email"
                type="email"
                value={profileForm.email}
                onChange={(event) => setProfileForm((current) => ({ ...current, email: event.target.value }))}
              />
            </div>
            <div className="mt-6 flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setIsEditingProfile(false)}>
                Batal
              </Button>
              <Button className="flex-1" onClick={saveProfile}>
                Simpan
              </Button>
            </div>
          </Card>
        </div>
      )}
    </main>
  );
}
