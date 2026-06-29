'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useCartStore } from '@/lib/store';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Card } from '@/components/ui/Card';
import { formatCurrency } from '@/lib/utils';
import { useAuthStore, useOrderStore } from '@/lib/store';
import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';

type CheckoutStep = 'shipping' | 'payment' | 'confirm';

const destinationOptions = [
  { value: '152', label: 'Jakarta Pusat' },
  { value: '23', label: 'Bandung' },
  { value: '444', label: 'Surabaya' },
  { value: '399', label: 'Semarang' },
  { value: '455', label: 'Tangerang' },
  { value: '114', label: 'Denpasar' },
];

export default function CheckoutPage() {
  const user = useAuthStore((state) => state.user);
  const items = useCartStore((state) => state.items);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);
  const clearCart = useCartStore((state) => state.clearCart);
  const addOrder = useOrderStore((state) => state.addOrder);
  const [currentStep, setCurrentStep] = useState<CheckoutStep>('shipping');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Form States
  const [shippingInfo, setShippingInfo] = useState({
    firstName: '',
    lastName: '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    province: '',
  });

  const [shippingMethod, setShippingMethod] = useState('regular');
  const [destinationCityId, setDestinationCityId] = useState('');
  const [shippingRate, setShippingRate] = useState<{
    courier: string;
    service: string;
    description: string;
    etd: string;
    cost: number;
    mode: string;
    note?: string;
  } | null>(null);
  const [shippingError, setShippingError] = useState('');
  const [isCalculatingShipping, setIsCalculatingShipping] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('transfer');

  const totalPrice = getTotalPrice();
  const courier = shippingMethod === 'express' ? 'tiki' : 'jne';
  const shipmentWeight = useMemo(
    () => Math.max(500, items.reduce((total, item) => total + item.quantity * 200, 0)),
    [items]
  );
  const shippingCost = shippingRate?.cost || (shippingMethod === 'express' ? 38000 : 22000);
  const isFreeShipping = totalPrice >= 500000;
  const finalShipping = isFreeShipping ? 0 : shippingCost;
  const grandTotal = totalPrice + finalShipping;

  useEffect(() => {
    if (!destinationCityId) return;

    let isActive = true;
    setIsCalculatingShipping(true);
    setShippingError('');

    fetch('/api/shipping/rajaongkir', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        destination: destinationCityId,
        weight: shipmentWeight,
        courier,
      }),
    })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.error || 'Gagal menghitung ongkir.');
        }
        if (isActive) {
          setShippingRate(result.data);
        }
      })
      .catch((error) => {
        if (isActive) {
          setShippingRate(null);
          setShippingError(error instanceof Error ? error.message : 'Gagal menghitung ongkir.');
        }
      })
      .finally(() => {
        if (isActive) {
          setIsCalculatingShipping(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, [courier, destinationCityId, shipmentWeight]);

  const handleShippingChange = (field: string, value: string) => {
    setShippingInfo({ ...shippingInfo, [field]: value });
  };

  const isShippingComplete =
    shippingInfo.firstName &&
    shippingInfo.lastName &&
    shippingInfo.email &&
    shippingInfo.phone &&
    shippingInfo.address &&
    shippingInfo.city &&
    shippingInfo.province &&
    destinationCityId;

  const handleCompleteOrder = async () => {
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const checkoutPayload = {
        customer: {
          firstName: shippingInfo.firstName,
          lastName: shippingInfo.lastName,
          email: shippingInfo.email,
          phone: shippingInfo.phone,
        },
        shippingAddress: {
          address: shippingInfo.address,
          city: shippingInfo.city,
          province: shippingInfo.province,
          postalCode: shippingInfo.postalCode,
        },
        shippingMethod,
        shippingCost: finalShipping,
        paymentMethod,
        items: items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
        })),
      };

      const endpoint = paymentMethod === 'cod' ? '/api/orders' : '/api/payments/midtrans';
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(checkoutPayload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Pesanan gagal dibuat.');
      }

      const order = paymentMethod === 'cod' ? result.data : result.data.order;
      window.sessionStorage.setItem('moods:last-order', JSON.stringify(order));
      addOrder(order);
      clearCart();

      if (paymentMethod !== 'cod' && result.data.payment.redirectUrl) {
        window.location.href = result.data.payment.redirectUrl;
        return;
      }

      window.location.href = '/order-confirmation';
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Pesanan gagal dibuat.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <main className="min-h-screen py-12 px-4 bg-background">
        <div className="max-w-4xl mx-auto">
          <Card className="text-center py-12">
            <p className="text-neutral-600 text-lg mb-6">Keranjang Anda kosong</p>
            <Link href="/products">
              <Button>Kembali Belanja</Button>
            </Link>
          </Card>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen py-12 px-4 bg-background">
      <div className="max-w-5xl mx-auto">
        <Link href="/cart" className="flex items-center gap-2 text-neutral-600 hover:text-primary mb-8 transition-colors">
          <ChevronLeft size={18} />
          Kembali ke Keranjang
        </Link>

        {/* Progress Indicator */}
        <div className="flex gap-4 mb-12">
          {(['shipping', 'payment', 'confirm'] as const).map((step, index) => (
            <div key={step} className="flex items-center">
              <motion.div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                  step === currentStep
                    ? 'bg-accent text-white scale-110'
                    : ['shipping', 'payment'].includes(step) && currentStep === 'confirm'
                    ? 'bg-primary text-white'
                    : 'bg-neutral-200 text-neutral-600'
                }`}
              >
                {index + 1}
              </motion.div>
              <span className="text-sm font-semibold text-primary ml-2">
                {step === 'shipping' ? 'Alamat' : step === 'payment' ? 'Pembayaran' : 'Konfirmasi'}
              </span>
              {index < 2 && <div className="w-8 border-t border-neutral-300 mx-2" />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Card className="p-6 md:p-8 space-y-6">
              {/* SHIPPING STEP */}
              {currentStep === 'shipping' && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <h2 className="font-semibold text-2xl text-primary">Informasi Pengiriman</h2>

                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="Nama Depan"
                      placeholder="Nama"
                      value={shippingInfo.firstName}
                      onChange={(e) => handleShippingChange('firstName', e.target.value)}
                    />
                    <Input
                      label="Nama Belakang"
                      placeholder="Belakang"
                      value={shippingInfo.lastName}
                      onChange={(e) => handleShippingChange('lastName', e.target.value)}
                    />
                  </div>

                  <Input
                    label="Email"
                    type="email"
                    placeholder="email@example.com"
                    value={shippingInfo.email}
                    onChange={(e) => handleShippingChange('email', e.target.value)}
                  />

                  <Input
                    label="Nomor Telepon"
                    type="tel"
                    placeholder="+62..."
                    value={shippingInfo.phone}
                    onChange={(e) => handleShippingChange('phone', e.target.value)}
                  />

                  <Input
                    label="Alamat"
                    placeholder="Jalan, nomor, apartment, dll"
                    value={shippingInfo.address}
                    onChange={(e) => handleShippingChange('address', e.target.value)}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <Select
                      label="Provinsi"
                      options={[
                        { value: 'jawa-timur', label: 'Jawa Timur' },
                        { value: 'dki-jakarta', label: 'DKI Jakarta' },
                        { value: 'jawa-barat', label: 'Jawa Barat' },
                        { value: 'jawa-tengah', label: 'Jawa Tengah' },
                        { value: 'banten', label: 'Banten' },
                        { value: 'bali', label: 'Bali' },
                      ]}
                      value={shippingInfo.province}
                      onChange={(e) => handleShippingChange('province', e.target.value)}
                    />
                    <Select
                      label="Kabupaten/Kota"
                      options={destinationOptions}
                      value={destinationCityId}
                      onChange={(e) => {
                        setDestinationCityId(e.target.value);
                        const destination = destinationOptions.find((option) => option.value === e.target.value);
                        handleShippingChange('city', destination?.label || '');
                      }}
                    />
                  </div>

                  <Input
                    label="Kode Pos"
                    placeholder="12345"
                    value={shippingInfo.postalCode}
                    onChange={(e) => handleShippingChange('postalCode', e.target.value)}
                  />

                  <div className="space-y-3 pt-4">
                    <p className="font-semibold text-primary">Metode Pengiriman</p>
                    <label className="flex items-center gap-3 p-3 border border-neutral-200 rounded-lg cursor-pointer hover:border-accent hover:bg-accent hover:bg-opacity-5">
                      <input
                        type="radio"
                        name="shipping"
                        value="regular"
                        checked={shippingMethod === 'regular'}
                        onChange={(e) => setShippingMethod(e.target.value)}
                      />
                      <div>
                        <p className="font-semibold text-primary">Regular JNE</p>
                        <p className="text-sm text-neutral-600">
                          {isCalculatingShipping && shippingMethod === 'regular'
                            ? 'Menghitung ongkir...'
                            : isFreeShipping
                            ? 'GRATIS'
                            : shippingMethod === 'regular'
                            ? formatCurrency(finalShipping)
                            : 'Hitung setelah dipilih'}
                        </p>
                      </div>
                    </label>

                    <label className="flex items-center gap-3 p-3 border border-neutral-200 rounded-lg cursor-pointer hover:border-accent hover:bg-accent hover:bg-opacity-5">
                      <input
                        type="radio"
                        name="shipping"
                        value="express"
                        checked={shippingMethod === 'express'}
                        onChange={(e) => setShippingMethod(e.target.value)}
                      />
                      <div>
                        <p className="font-semibold text-primary">Express TIKI</p>
                        <p className="text-sm text-neutral-600">
                          {isCalculatingShipping && shippingMethod === 'express'
                            ? 'Menghitung ongkir...'
                            : isFreeShipping
                            ? 'GRATIS'
                            : shippingMethod === 'express'
                            ? formatCurrency(finalShipping)
                            : 'Hitung setelah dipilih'}
                        </p>
                      </div>
                    </label>

                    {shippingRate && (
                      <div className="rounded-lg border border-neutral-200 bg-background p-3 text-sm text-neutral-700">
                        RajaOngkir {shippingRate.mode === 'demo' ? 'demo' : 'live'}: {shippingRate.service} -{' '}
                        {shippingRate.description}, estimasi {shippingRate.etd} hari.
                      </div>
                    )}

                    {shippingError && (
                      <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                        {shippingError}
                      </div>
                    )}
                  </div>

                  <Button
                    size="lg"
                    onClick={() => setCurrentStep('payment')}
                    disabled={!isShippingComplete}
                    className="w-full"
                  >
                    Lanjut ke Pembayaran →
                  </Button>
                </motion.div>
              )}

              {/* PAYMENT STEP */}
              {currentStep === 'payment' && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <h2 className="font-semibold text-2xl text-primary">Metode Pembayaran</h2>

                  <div className="space-y-3">
                    {[
                      { id: 'transfer', label: 'Transfer Bank', desc: 'Transfer ke rekening Moods' },
                      { id: 'ewallet', label: 'E-Wallet', desc: 'GoPay, OVO, Dana, DANA' },
                      { id: 'cod', label: 'COD', desc: 'Bayar di tempat (Jakarta area)' },
                      { id: 'card', label: 'Kartu Kredit', desc: 'Visa, Mastercard, Amex' },
                    ].map((method) => (
                      <label
                        key={method.id}
                        className="flex items-center gap-3 p-4 border border-neutral-200 rounded-lg cursor-pointer hover:border-accent hover:bg-accent hover:bg-opacity-5"
                      >
                        <input
                          type="radio"
                          name="payment"
                          value={method.id}
                          checked={paymentMethod === method.id}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                        />
                        <div>
                          <p className="font-semibold text-primary">{method.label}</p>
                          <p className="text-sm text-neutral-600">{method.desc}</p>
                        </div>
                      </label>
                    ))}
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => setCurrentStep('shipping')}
                      className="flex-1"
                    >
                      ← Kembali
                    </Button>
                    <Button
                      size="lg"
                      onClick={() => setCurrentStep('confirm')}
                      className="flex-1"
                    >
                      Lanjut ke Konfirmasi →
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* CONFIRM STEP */}
              {currentStep === 'confirm' && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <h2 className="font-semibold text-2xl text-primary">Konfirmasi Pesanan</h2>

                  <div className="space-y-4">
                    <div>
                      <p className="font-semibold text-primary mb-2">Alamat Pengiriman</p>
                      <p className="text-neutral-700">
                        {shippingInfo.firstName} {shippingInfo.lastName}
                      </p>
                      <p className="text-neutral-700">{shippingInfo.address}</p>
                      <p className="text-neutral-700">
                        {shippingInfo.city}, {shippingInfo.province} {shippingInfo.postalCode}
                      </p>
                      <p className="text-neutral-700">{shippingInfo.phone}</p>
                    </div>

                    <div className="border-t border-b border-neutral-200 py-4">
                      <p className="font-semibold text-primary mb-3">Metode Pengiriman</p>
                      <p className="text-neutral-700">
                        {shippingMethod === 'regular' ? 'Regular (5-7 hari)' : 'Express (2-3 hari)'}
                      </p>
                    </div>

                    <div className="border-b border-neutral-200 pb-4">
                      <p className="font-semibold text-primary mb-3">Metode Pembayaran</p>
                      <p className="text-neutral-700">
                        {paymentMethod === 'transfer'
                          ? 'Transfer Bank'
                          : paymentMethod === 'ewallet'
                          ? 'E-Wallet'
                          : paymentMethod === 'cod'
                          ? 'COD'
                          : 'Kartu Kredit'}
                      </p>
                    </div>
                  </div>

                  <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
                    Semua informasi sudah benar. Klik &quot;Selesaikan Pesanan&quot; untuk melanjutkan.
                  </div>

                  {submitError && (
                    <div className="rounded border border-red-200 bg-red-50 px-4 py-3 text-red-700">
                      {submitError}
                    </div>
                  )}

                  <div className="flex gap-3 pt-4">
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => setCurrentStep('payment')}
                      className="flex-1"
                    >
                      ← Kembali
                    </Button>
                    <Button size="lg" onClick={handleCompleteOrder} className="flex-1" disabled={isSubmitting}>
                      {isSubmitting ? 'Memproses...' : 'Selesaikan Pesanan'}
                    </Button>
                  </div>
                </motion.div>
              )}
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-24 p-6 space-y-4">
              <h3 className="font-semibold text-lg text-primary">Ringkasan Pesanan</h3>

              <div className="space-y-3 max-h-64 overflow-y-auto border-b border-neutral-200 pb-4">
                {items.map((item) => (
                  <div key={item.productId} className="flex justify-between text-sm">
                    <span className="text-neutral-600">{item.product.name} x{item.quantity}</span>
                    <span className="font-semibold">{formatCurrency(item.product.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-600">Subtotal</span>
                  <span>{formatCurrency(totalPrice)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-600">Pengiriman</span>
                  <span className={isFreeShipping ? 'text-green-600 font-semibold' : ''}>
                    {isFreeShipping ? 'GRATIS' : formatCurrency(finalShipping)}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center bg-neutral-50 p-3 rounded">
                <span className="font-semibold text-primary">Total</span>
                <span className="text-xl font-bold text-accent">{formatCurrency(grandTotal)}</span>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}
