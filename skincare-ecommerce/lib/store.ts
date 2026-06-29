'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product } from './data';

interface CartState {
  items: CartItem[];
  addItem: (product: Product, quantity: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product: Product, quantity: number) => {
        set((state) => {
          const safeQuantity = Math.max(1, Math.min(quantity, product.stock));
          const existingItem = state.items.find((item) => item.productId === product.id);

          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.productId === product.id
                  ? { ...item, quantity: Math.min(item.quantity + safeQuantity, product.stock) }
                  : item
              ),
            };
          }

          return {
            items: [...state.items, { productId: product.id, quantity: safeQuantity, product }],
          };
        });
      },

      removeItem: (productId: string) => {
        set((state) => ({
          items: state.items.filter((item) => item.productId !== productId),
        }));
      },

      updateQuantity: (productId: string, quantity: number) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.productId === productId
              ? { ...item, quantity: Math.max(1, Math.min(quantity, item.product.stock)) }
              : item
          ),
        }));
      },

      clearCart: () => {
        set({ items: [] });
      },

      getTotalPrice: () => {
        const state = get();
        return state.items.reduce((total, item) => total + item.product.price * item.quantity, 0);
      },

      getTotalItems: () => {
        const state = get();
        return state.items.reduce((total, item) => total + item.quantity, 0);
      },
    }),
    {
      name: 'moods-cart',
    }
  )
);

// Wishlist Store
interface WishlistState {
  items: string[];
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (productId: string) => {
        set((state) => ({
          items: [...new Set([...state.items, productId])],
        }));
      },

      removeItem: (productId: string) => {
        set((state) => ({
          items: state.items.filter((id) => id !== productId),
        }));
      },

      isInWishlist: (productId: string) => {
        const state = get();
        return state.items.includes(productId);
      },
    }),
    {
      name: 'moods-wishlist',
    }
  )
);

export interface StoredOrder {
  orderNumber: string;
  status: string;
  customer: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  shippingAddress: {
    address: string;
    city: string;
    province: string;
    postalCode: string;
  };
  shippingMethod: string;
  paymentMethod: string;
  items: {
    productId: string;
    name: string;
    quantity: number;
    unitPrice: number;
    subtotal: number;
  }[];
  totals: {
    subtotal: number;
    shipping: number;
    grandTotal: number;
    grandTotalFormatted: string;
  };
  createdAt: string;
}

interface OrderState {
  orders: StoredOrder[];
  addOrder: (order: StoredOrder) => void;
  clearOrders: () => void;
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set) => ({
      orders: [],

      addOrder: (order: StoredOrder) => {
        set((state) => ({
          orders: [order, ...state.orders.filter((item) => item.orderNumber !== order.orderNumber)].slice(0, 20),
        }));
      },

      clearOrders: () => set({ orders: [] }),
    }),
    {
      name: 'moods-orders',
    }
  )
);

export interface AuthUser {
  name: string;
  email: string;
  joinDate: string;
}

interface AuthState {
  user: AuthUser | null;
  login: (email: string, password: string) => void;
  register: (name: string, email: string, password: string) => void;
  updateProfile: (profile: Pick<AuthUser, 'name' | 'email'>) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,

      login: (email: string) => {
        const fallbackName = email
          .split('@')[0]
          .split(/[._-]/)
          .filter(Boolean)
          .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
          .join(' ');

        set({
          user: {
            name: fallbackName || 'Moods Customer',
            email,
            joinDate: new Date().toISOString(),
          },
        });
      },

      register: (name: string, email: string) => {
        set({
          user: {
            name,
            email,
            joinDate: new Date().toISOString(),
          },
        });
      },

      updateProfile: (profile) => {
        set((state) => ({
          user: state.user
            ? {
                ...state.user,
                ...profile,
              }
            : null,
        }));
      },

      logout: () => set({ user: null }),
    }),
    {
      name: 'moods-auth',
    }
  )
);
