'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product, WHATSAPP_NUMBER } from '@/lib/products';

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (product: Product, size: string) => void;
  removeItem: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;
  checkoutWhatsApp: () => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((s) => ({ isOpen: !s.isOpen })),

      addItem: (product, size) => {
        const items = get().items;
        const existing = items.find(
          (i) => i.product.id === product.id && i.size === size
        );
        if (existing) {
          set({
            items: items.map((i) =>
              i.product.id === product.id && i.size === size
                ? { ...i, quantity: i.quantity + 1 }
                : i
            ),
          });
        } else {
          set({ items: [...items, { product, size, quantity: 1 }] });
        }
        set({ isOpen: true });
      },

      removeItem: (productId, size) => {
        set({
          items: get().items.filter(
            (i) => !(i.product.id === productId && i.size === size)
          ),
        });
      },

      updateQuantity: (productId, size, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId, size);
          return;
        }
        set({
          items: get().items.map((i) =>
            i.product.id === productId && i.size === size
              ? { ...i, quantity }
              : i
          ),
        });
      },

      clearCart: () => set({ items: [] }),

      totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),

      totalPrice: () =>
        get().items.reduce(
          (sum, i) => sum + i.product.price * i.quantity,
          0
        ),

      checkoutWhatsApp: () => {
        const items = get().items;
        if (items.length === 0) return;

        const lines = items
          .map(
            (i) =>
              `• ${i.product.name} | Talla: ${i.size} | Cant: ${i.quantity} | $${(i.product.price * i.quantity).toLocaleString('es-CO')}`
          )
          .join('\n');

        const total = get().totalPrice();
        const message = `¡Hola MIAMI KICKS CO! 🔥 Quiero realizar el siguiente pedido:\n\n${lines}\n\n💰 TOTAL: $${total.toLocaleString('es-CO')}\n\n¿Cómo coordino el pago y el envío? ¡Gracias!`;
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
      },
    }),
    { name: 'miami-kicks-cart' }
  )
);
