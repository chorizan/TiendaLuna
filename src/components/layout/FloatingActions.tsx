"use client";

import Link from "next/link";
import { MessageCircle, FileText, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { useQuotes } from "@/context/QuotesContext";

export function FloatingActions() {
  const { itemCount, toggleCart } = useCart();
  const { itemCount: quoteCount } = useQuotes();

  return (
    <div className="fixed right-4 bottom-20 z-40 flex flex-col gap-3 md:bottom-8 md:right-6">
      <motion.a
        href="https://wa.me/51960929243?text=Hola%20Luna%2C%20me%20gustar%C3%ADa%20obtener%20m%C3%A1s%20informaci%C3%B3n"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring" }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-medium"
        aria-label="WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </motion.a>

      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.1, type: "spring" }}
      >
        <Link
          href="/cotizaciones"
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-champagne text-rosa-vintage shadow-medium transition-transform hover:scale-105"
          aria-label="Cotizaciones"
        >
          <FileText className="h-6 w-6" />
          {quoteCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-rosa-vintage text-[10px] font-bold text-white">
              {quoteCount}
            </span>
          )}
        </Link>
      </motion.div>

      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: "spring" }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => toggleCart(true)}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-rosa-vintage text-white shadow-medium md:hidden"
        aria-label="Carrito"
      >
        <ShoppingBag className="h-6 w-6" />
        {itemCount > 0 && (
          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-dorado-suave text-[10px] font-bold text-white">
            {itemCount}
          </span>
        )}
      </motion.button>
    </div>
  );
}
