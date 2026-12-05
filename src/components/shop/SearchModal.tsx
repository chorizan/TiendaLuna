"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, Tag, Grid3X3, Sparkles } from "lucide-react";
import { searchProducts } from "@/lib/data/products";
import { categories } from "@/lib/data/categories";
import { promotions } from "@/lib/data/content";
import { formatPrice } from "@/lib/utils";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const productResults = searchProducts(query);
  const categoryResults = categories.filter(
    (c) =>
      query &&
      (c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.description.toLowerCase().includes(query.toLowerCase()))
  );
  const promoResults = promotions.filter(
    (p) => query && p.title.toLowerCase().includes(query.toLowerCase())
  );

  const hasResults =
    query.length > 0 &&
    (productResults.length > 0 ||
      categoryResults.length > 0 ||
      promoResults.length > 0);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-0 right-0 left-0 z-[70] p-4 pt-20 sm:p-6 sm:pt-24"
          >
            <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl bg-blanco-puro shadow-medium">
              <div className="flex items-center gap-3 border-b border-rosa-pastel px-5 py-4">
                <Search className="h-5 w-5 text-rosa-vintage" />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar productos, categorías, colecciones..."
                  className="flex-1 bg-transparent text-base outline-none placeholder:text-gray-400"
                />
                <button
                  onClick={onClose}
                  className="rounded-full p-2 hover:bg-rosa-pastel"
                  aria-label="Cerrar búsqueda"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="max-h-[60vh] overflow-y-auto p-4">
                {!query && (
                  <div className="space-y-4 py-4 text-center text-sm text-gray-400">
                    <p>Busca productos, categorías, colecciones o promociones</p>
                    <div className="flex flex-wrap justify-center gap-2">
                      {["vela", "regalo", "decoración", "belleza"].map((term) => (
                        <button
                          key={term}
                          onClick={() => setQuery(term)}
                          className="rounded-full bg-rosa-pastel px-4 py-1.5 text-xs text-rosa-vintage capitalize transition-colors hover:bg-rosa-empolvado hover:text-white"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {query && !hasResults && (
                  <p className="py-8 text-center text-sm text-gray-400">
                    No se encontraron resultados para &ldquo;{query}&rdquo;
                  </p>
                )}

                {categoryResults.length > 0 && (
                  <ResultSection icon={Grid3X3} title="Categorías">
                    {categoryResults.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/categorias/${cat.slug}`}
                        onClick={onClose}
                        className="flex items-center gap-3 rounded-2xl p-3 transition-colors hover:bg-rosa-pastel/50"
                      >
                        <span className="text-sm font-medium text-gray-700">
                          {cat.name}
                        </span>
                        <span className="text-xs text-gray-400">
                          {cat.productCount} productos
                        </span>
                      </Link>
                    ))}
                  </ResultSection>
                )}

                {productResults.length > 0 && (
                  <ResultSection icon={Tag} title="Productos">
                    {productResults.map((product) => (
                      <Link
                        key={product.id}
                        href={`/tienda/${product.slug}`}
                        onClick={onClose}
                        className="flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-rosa-pastel/50"
                      >
                        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-rosa-pastel">
                          <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            className="object-cover"
                            sizes="56px"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-gray-800">
                            {product.name}
                          </p>
                          <p className="text-xs text-gray-400">{product.category}</p>
                        </div>
                        <span className="text-sm font-semibold text-rosa-vintage">
                          {formatPrice(product.price)}
                        </span>
                      </Link>
                    ))}
                  </ResultSection>
                )}

                {promoResults.length > 0 && (
                  <ResultSection icon={Sparkles} title="Promociones">
                    {promoResults.map((promo) => (
                      <Link
                        key={promo.id}
                        href={promo.link}
                        onClick={onClose}
                        className="flex items-center justify-between rounded-2xl p-3 transition-colors hover:bg-rosa-pastel/50"
                      >
                        <span className="text-sm font-medium text-gray-700">
                          {promo.title}
                        </span>
                        <span className="rounded-full bg-rosa-vintage px-2 py-0.5 text-xs font-bold text-white">
                          {promo.discount}
                        </span>
                      </Link>
                    ))}
                  </ResultSection>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function ResultSection({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-4">
      <div className="mb-2 flex items-center gap-2 px-3">
        <Icon className="h-4 w-4 text-rosa-vintage" />
        <span className="text-xs font-semibold tracking-wider text-gray-500 uppercase">
          {title}
        </span>
      </div>
      <div className="space-y-1">{children}</div>
    </div>
  );
}
