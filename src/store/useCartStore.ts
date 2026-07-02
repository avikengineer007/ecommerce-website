import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { MockProduct } from '@/lib/mockProducts';

export interface CartItem {
  product: MockProduct;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

interface Coupon {
  code: string;
  discountPercent: number;
}

interface CartState {
  items: CartItem[];
  coupon: Coupon | null;
  addItem: (product: MockProduct, quantity?: number, size?: string, color?: string) => void;
  removeItem: (productId: string, size?: string, color?: string) => void;
  updateQuantity: (productId: string, quantity: number, size?: string, color?: string) => void;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  clearCart: () => void;
  
  // Helpers for calculations
  getSubtotal: () => number;
  getDiscount: () => number;
  getDeliveryCharge: () => number;
  getTotal: () => number;
  getItemCount: () => number;
}

const AVAILABLE_COUPONS: Record<string, number> = {
  'JKART20': 20,
  'WELCOME10': 10,
  'SUPERDEAL50': 50,
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      coupon: null,

      addItem: (product, quantity = 1, size, color) => {
        set((state) => {
          const existingIndex = state.items.findIndex(
            (item) =>
              item.product.id === product.id &&
              item.selectedSize === size &&
              item.selectedColor === color
          );

          if (existingIndex > -1) {
            const updatedItems = [...state.items];
            updatedItems[existingIndex].quantity += quantity;
            return { items: updatedItems };
          } else {
            return {
              items: [...state.items, { product, quantity, selectedSize: size, selectedColor: color }]
            };
          }
        });
      },

      removeItem: (productId, size, color) => {
        set((state) => ({
          items: state.items.filter(
            (item) =>
              !(
                item.product.id === productId &&
                item.selectedSize === size &&
                item.selectedColor === color
              )
          ),
        }));
      },

      updateQuantity: (productId, quantity, size, color) => {
        if (quantity <= 0) {
          get().removeItem(productId, size, color);
          return;
        }
        set((state) => ({
          items: state.items.map((item) =>
            item.product.id === productId &&
            item.selectedSize === size &&
            item.selectedColor === color
              ? { ...item, quantity }
              : item
          ),
        }));
      },

      applyCoupon: (code) => {
        const uppercaseCode = code.toUpperCase().trim();
        const discountPercent = AVAILABLE_COUPONS[uppercaseCode];

        if (discountPercent !== undefined) {
          set({ coupon: { code: uppercaseCode, discountPercent } });
          return { success: true, message: `Coupon applied successfully! You got ${discountPercent}% off.` };
        }

        return { success: false, message: 'Invalid coupon code. Try JKART20 or WELCOME10.' };
      },

      removeCoupon: () => set({ coupon: null }),

      clearCart: () => set({ items: [], coupon: null }),

      // Calculations
      getSubtotal: () => {
        return get().items.reduce((total, item) => total + item.product.price * item.quantity, 0);
      },

      getDiscount: () => {
        const subtotal = get().getSubtotal();
        const discountPercent = get().coupon?.discountPercent || 0;
        return Math.round((subtotal * discountPercent) / 100);
      },

      getDeliveryCharge: () => {
        const subtotal = get().getSubtotal();
        const discount = get().getDiscount();
        const finalBasketPrice = subtotal - discount;

        if (finalBasketPrice === 0) return 0;
        // Free delivery on purchases above ₹499
        return finalBasketPrice >= 499 ? 0 : 49;
      },

      getTotal: () => {
        const subtotal = get().getSubtotal();
        const discount = get().getDiscount();
        const delivery = get().getDeliveryCharge();
        return subtotal - discount + delivery;
      },

      getItemCount: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      }
    }),
    {
      name: 'jkart-cart-store',
    }
  )
);
