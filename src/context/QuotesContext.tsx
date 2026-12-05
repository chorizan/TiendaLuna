"use client";

import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  type ReactNode,
} from "react";
import type { QuoteItem, Product, QuoteFormData } from "@/types";

interface QuotesState {
  items: QuoteItem[];
  isOpen: boolean;
}

type QuotesAction =
  | { type: "ADD_ITEM"; product: Product; quantity?: number }
  | { type: "REMOVE_ITEM"; productId: string }
  | { type: "UPDATE_QUANTITY"; productId: string; quantity: number }
  | { type: "UPDATE_NOTES"; productId: string; notes: string }
  | { type: "CLEAR_QUOTES" }
  | { type: "TOGGLE_QUOTES"; open?: boolean }
  | { type: "LOAD_QUOTES"; items: QuoteItem[] };

function quotesReducer(state: QuotesState, action: QuotesAction): QuotesState {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.items.find((i) => i.product.id === action.product.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.product.id === action.product.id
              ? { ...i, quantity: i.quantity + (action.quantity ?? 1) }
              : i
          ),
        };
      }
      return {
        ...state,
        items: [
          ...state.items,
          { product: action.product, quantity: action.quantity ?? 1 },
        ],
      };
    }
    case "REMOVE_ITEM":
      return { ...state, items: state.items.filter((i) => i.product.id !== action.productId) };
    case "UPDATE_QUANTITY":
      return {
        ...state,
        items: state.items.map((i) =>
          i.product.id === action.productId ? { ...i, quantity: action.quantity } : i
        ),
      };
    case "UPDATE_NOTES":
      return {
        ...state,
        items: state.items.map((i) =>
          i.product.id === action.productId ? { ...i, notes: action.notes } : i
        ),
      };
    case "CLEAR_QUOTES":
      return { ...state, items: [] };
    case "TOGGLE_QUOTES":
      return { ...state, isOpen: action.open ?? !state.isOpen };
    case "LOAD_QUOTES":
      return { ...state, items: action.items };
    default:
      return state;
  }
}

interface QuotesContextValue {
  items: QuoteItem[];
  isOpen: boolean;
  itemCount: number;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  updateNotes: (productId: string, notes: string) => void;
  clearQuotes: () => void;
  toggleQuotes: (open?: boolean) => void;
  buildWhatsAppMessage: (form: QuoteFormData) => string;
  buildEmailBody: (form: QuoteFormData) => string;
}

const QuotesContext = createContext<QuotesContextValue | null>(null);

export function QuotesProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(quotesReducer, { items: [], isOpen: false });

  useEffect(() => {
    const saved = localStorage.getItem("luna-quotes");
    if (saved) {
      try {
        dispatch({ type: "LOAD_QUOTES", items: JSON.parse(saved) });
      } catch {
        /* ignore */
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("luna-quotes", JSON.stringify(state.items));
  }, [state.items]);

  const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0);

  const buildProductList = () =>
    state.items
      .map(
        (item) =>
          `• ${item.product.name} x${item.quantity} — S/ ${(item.product.price * item.quantity).toFixed(2)}${item.notes ? `\n  Notas: ${item.notes}` : ""}`
      )
      .join("\n");

  const buildWhatsAppMessage = (form: QuoteFormData) => {
    const products = buildProductList();
    return encodeURIComponent(
      `*Solicitud de Cotización — Luna*\n\n` +
        `*Nombre:* ${form.name}\n` +
        (form.company ? `*Empresa:* ${form.company}\n` : "") +
        `*Email:* ${form.email}\n` +
        `*WhatsApp:* ${form.whatsapp}\n` +
        `*Ciudad:* ${form.city}\n\n` +
        `*Productos:*\n${products}\n\n` +
        `*Mensaje:* ${form.message}\n` +
        (form.comments ? `\n*Comentarios:* ${form.comments}` : "")
    );
  };

  const buildEmailBody = (form: QuoteFormData) => {
    const products = buildProductList();
    return encodeURIComponent(
      `Solicitud de Cotización — Luna\n\n` +
        `Nombre: ${form.name}\n` +
        (form.company ? `Empresa: ${form.company}\n` : "") +
        `Email: ${form.email}\n` +
        `WhatsApp: ${form.whatsapp}\n` +
        `Ciudad: ${form.city}\n\n` +
        `Productos:\n${products}\n\n` +
        `Mensaje: ${form.message}\n` +
        (form.comments ? `\nComentarios: ${form.comments}` : "")
    );
  };

  const value: QuotesContextValue = {
    items: state.items,
    isOpen: state.isOpen,
    itemCount,
    addItem: (product, quantity) =>
      dispatch({ type: "ADD_ITEM", product, quantity }),
    removeItem: (productId) => dispatch({ type: "REMOVE_ITEM", productId }),
    updateQuantity: (productId, quantity) =>
      dispatch({ type: "UPDATE_QUANTITY", productId, quantity }),
    updateNotes: (productId, notes) =>
      dispatch({ type: "UPDATE_NOTES", productId, notes }),
    clearQuotes: () => dispatch({ type: "CLEAR_QUOTES" }),
    toggleQuotes: (open) => dispatch({ type: "TOGGLE_QUOTES", open }),
    buildWhatsAppMessage,
    buildEmailBody,
  };

  return (
    <QuotesContext.Provider value={value}>{children}</QuotesContext.Provider>
  );
}

export function useQuotes() {
  const ctx = useContext(QuotesContext);
  if (!ctx) throw new Error("useQuotes must be used within QuotesProvider");
  return ctx;
}
