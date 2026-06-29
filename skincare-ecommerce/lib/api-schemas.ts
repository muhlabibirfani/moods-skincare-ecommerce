import { z } from 'zod';

export const orderItemSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().min(1).max(99),
});

export const orderSchema = z.object({
  customer: z.object({
    firstName: z.string().min(2),
    lastName: z.string().min(1),
    email: z.string().email(),
    phone: z.string().min(8),
  }),
  shippingAddress: z.object({
    address: z.string().min(8),
    city: z.string().min(2),
    province: z.string().min(2),
    postalCode: z.string().min(4).max(10),
  }),
  shippingMethod: z.enum(['regular', 'express']),
  shippingCost: z.number().int().min(0).optional(),
  paymentMethod: z.enum(['transfer', 'ewallet', 'cod', 'card']),
  items: z.array(orderItemSchema).min(1),
});

export const midtransPaymentSchema = orderSchema.extend({
  orderNumber: z.string().min(1).optional(),
});

export const shippingRateSchema = z.object({
  destination: z.string().min(1),
  weight: z.number().int().min(1),
  courier: z.enum(['jne', 'tiki', 'pos']),
});

export const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(3),
  message: z.string().min(10),
});

export const newsletterSchema = z.object({
  email: z.string().email(),
});

export const adminProductSchema = z.object({
  name: z.string().min(2),
  tagline: z.string().min(3),
  price: z.number().int().positive(),
  image: z.string().url(),
  rating: z.number().min(0).max(5),
  reviews: z.number().int().min(0),
  skinTypes: z.array(z.string()).min(1),
  concerns: z.array(z.string()).min(1),
  description: z.string().min(20),
  ingredients: z.array(z.string()).min(1),
  howToUse: z.string().min(10),
  stock: z.number().int().min(0),
  bpomNumber: z.string().regex(/^NA\d{11}$/),
  bpomStatus: z.enum(['verified', 'pending', 'unverified']),
  bpomVerifiedAt: z.string().optional(),
});
