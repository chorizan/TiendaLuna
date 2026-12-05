"use client";

import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  type ReactNode,
} from "react";
import type { CartItem, Product } from "@/types";

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  coupon: string | null;
  discount: number;
}

type CartAction =
  | { type: "ADD_ITEM"; product: Product; quantity?: number; color?: string; size?: string }
  | { type: "REMOVE_ITEM"; productId: string }
  | { type: "UPDATE_QUANTITY"; productId: string; quantity: number }
  | { type: "CLEAR_CART" }
  | { type: "TOGGLE_CART"; open?: boolean }
  | { type: "APPLY_COUPON"; code: string; discount: number }
  | { type: "LOAD_CART"; items: CartItem[] };

const SHIPPING_COST = 15;
const TAX_RATE = 0.18;

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.items.find(
        (i) =>
          i.product.id === action.product.id &&
          i.selectedColor === action.color &&
          i.selectedSize === action.size
      );
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.product.id === action.product.id &&
            i.selectedColor === action.color &&
            i.selectedSize === action.size
              ? { ...i, quantity: i.quantity + (action.quantity ?? 1) }
              : i
          ),
          isOpen: true,
        };
      }
      return {
        ...state,
        items: [
          ...state.items,
          {
            product: action.product,
            quantity: action.quantity ?? 1,
            selectedColor: action.color,
            selectedSize: action.size,
          },
        ],
        isOpen: true,
      };
    }
    case "REMOVE_ITEM":
      return { ...state, items: state.items.filter((i) => i.product.id !== action.productId) };
    case "UPDATE_QUANTITY":
      if (action.quantity <= 0) {
        return { ...state, items: state.items.filter((i) => i.product.id !== action.productId) };
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.product.id === action.productId ? { ...i, quantity: action.quantity } : i
        ),
      };
    case "CLEAR_CART":
      return { ...state, items: [], coupon: null, discount: 0 };
    case "TOGGLE_CART":
      return { ...state, isOpen: action.open ?? !state.isOpen };
    case "APPLY_COUPON":
      return { ...state, coupon: action.code, discount: action.discount };
    case "LOAD_CART":
      return { ...state, items: action.items };
    default:
      return state;
  }
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  itemCount: number;
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  coupon: string | null;
  addItem: (product: Product, quantity?: number, color?: string, size?: string) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: (open?: boolean) => void;
  applyCoupon: (code: string) => boolean;
}

const CartContext = createContext<CartContextValue | null>(null);

const VALID_COUPONS: Record<string, number> = {
  LUNA10: 0.1,
  PRIMAVERA25: 0.25,
  BIENVENIDA15: 0.15,
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    isOpen: false,
    coupon: null,
    discount: 0,
  });

  useEffect(() => {
    const saved = localStorage.getItem("luna-cart");
    if (saved) {
      try {
        dispatch({ type: "LOAD_CART", items: JSON.parse(saved) });
      } catch {
        /* ignore */
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("luna-cart", JSON.stringify(state.items));
  }, [state.items]);

  const subtotal = state.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const discountAmount = subtotal * state.discount;
  const taxable = subtotal - discountAmount;
  const tax = taxable * TAX_RATE;
  const shipping = state.items.length > 0 ? SHIPPING_COST : 0;
  const total = taxable + tax + shipping;
  const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0);

  const value: CartContextValue = {
    items: state.items,
    isOpen: state.isOpen,
    itemCount,
    subtotal,
    tax,
    shipping,
    discount: discountAmount,
    total,
    coupon: state.coupon,
    addItem: (product, quantity, color, size) =>
      dispatch({ type: "ADD_ITEM", product, quantity, color, size }),
    removeItem: (productId) => dispatch({ type: "REMOVE_ITEM", productId }),
    updateQuantity: (productId, quantity) =>
      dispatch({ type: "UPDATE_QUANTITY", productId, quantity }),
    clearCart: () => dispatch({ type: "CLEAR_CART" }),
    toggleCart: (open) => dispatch({ type: "TOGGLE_CART", open }),
    applyCoupon: (code) => {
      const discount = VALID_COUPONS[code.toUpperCase()];
      if (discount) {
        dispatch({ type: "APPLY_COUPON", code: code.toUpperCase(), discount });
        return true;
      }
      return false;
    },
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
