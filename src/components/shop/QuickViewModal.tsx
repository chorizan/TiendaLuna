"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingCart, FileText, Heart } from "lucide-react";
import type { Product } from "@/types";
import { Button } from "@/components/ui/Button";
import { StarRating } from "@/components/ui/StarRating";
import { useCart } from "@/context/CartContext";
import { useFavorites } from "@/context/FavoritesContext";
import { useQuotes } from "@/context/QuotesContext";
import { formatPrice, calculateDiscount } from "@/lib/utils";

interface QuickViewModalProps {
  product: Product;
  open: boolean;
  onClose: () => void;
}

export function QuickViewModal({ product, open, onClose }: QuickViewModalProps) {
  const { addItem } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { addItem: addToQuote } = useQuotes();
  const [selectedImage, setSelectedImage] = useState(0);

  const discount = product.originalPrice
    ? calculateDiscount(product.price, product.originalPrice)
    : 0;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-4 z-[90] m-auto flex max-h-[90vh] max-w-3xl flex-col overflow-hidden rounded-3xl bg-blanco-puro shadow-medium sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 rounded-full bg-blanco-puro/80 p-2 backdrop-blur-sm hover:bg-rosa-pastel"
              aria-label="Cerrar"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid overflow-y-auto md:grid-cols-2">
              <div className="relative aspect-square bg-rosa-pastel/30">
                <Image
                  src={product.images[selectedImage]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                {product.images.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
                    {product.images.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedImage(i)}
                        className={`h-2 w-2 rounded-full transition-colors ${
                          i === selectedImage ? "bg-rosa-vintage" : "bg-white/60"
                        }`}
                        aria-label={`Imagen ${i + 1}`}
                      />
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-col p-6 sm:p-8">
                <p className="text-xs font-medium tracking-wider text-rosa-vintage uppercase">
                  {product.category}
                </p>
                <h2 className="mt-2 font-display text-2xl text-gray-800">
                  {product.name}
                </h2>
                <StarRating
                  rating={product.rating}
                  reviewCount={product.reviewCount}
                  showValue
                  size="md"
                  className="mt-3"
                />
                <p className="mt-4 text-sm leading-relaxed text-gray-500">
                  {product.shortDescription}
                </p>

                <div className="mt-4 flex items-baseline gap-3">
                  <span className="text-2xl font-semibold text-rosa-vintage">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice && (
                    <>
                      <span className="text-sm text-gray-400 line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                      <span className="rounded-full bg-rosa-vintage px-2 py-0.5 text-xs font-bold text-white">
                        -{discount}%
                      </span>
                    </>
                  )}
                </div>

                <div className="mt-auto space-y-3 pt-6">
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full"
                    onClick={() => {
                      addItem(product);
                      onClose();
                    }}
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Agregar al carrito
                  </Button>
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      variant="outline"
                      onClick={() => addToQuote(product)}
                    >
                      <FileText className="h-4 w-4" />
                      Cotización
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={() => toggleFavorite(product)}
                    >
                      <Heart
                        className={`h-4 w-4 ${isFavorite(product.id) ? "fill-rosa-vintage" : ""}`}
                      />
                      Favoritos
                    </Button>
                  </div>
                  <Link
                    href={`/tienda/${product.slug}`}
                    onClick={onClose}
                    className="block w-full py-2 text-center text-sm font-medium text-rosa-vintage transition-colors hover:text-rosa-empolvado"
                  >
                    Ver detalles completos →
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
