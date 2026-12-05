"use client";

import { CartProvider } from "./CartContext";
import { FavoritesProvider } from "./FavoritesContext";
import { QuotesProvider } from "./QuotesContext";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <FavoritesProvider>
        <QuotesProvider>{children}</QuotesProvider>
      </FavoritesProvider>
    </CartProvider>
  );
}
