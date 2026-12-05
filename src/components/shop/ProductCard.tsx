"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ShoppingCart,
  Heart,
  FileText,
  Eye,
  Share2,
} from "lucide-react";
import type { Product } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { StarRating } from "@/components/ui/StarRating";
import { useCart } from "@/context/CartContext";
import { useFavorites } from "@/context/FavoritesContext";
import { useQuotes } from "@/context/QuotesContext";
import { formatPrice, calculateDiscount, cn } from "@/lib/utils";
import { QuickViewModal } from "./QuickViewModal";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [quickView, setQuickView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const { addItem } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { addItem: addToQuote } = useQuotes();

  const discount = product.originalPrice
    ? calculateDiscount(product.price, product.originalPrice)
    : 0;
  const favorited = isFavorite(product.id);

  const handleShare = async () => {
    const url = `${window.location.origin}/tienda/${product.slug}`;
    if (navigator.share) {
      await navigator.share({ title: product.name, url });
    } else {
      await navigator.clipboard.writeText(url);
    }
  };

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.08, duration: 0.5 }}
        className="group relative"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className="relative overflow-hidden rounded-3xl bg-blanco-puro shadow-soft transition-shadow duration-500 group-hover:shadow-medium">
          <Link href={`/tienda/${product.slug}`} className="block">
            <div className="relative aspect-[4/5] overflow-hidden bg-rosa-pastel/30">
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                className={cn(
                  "object-cover transition-transform duration-700",
                  hovered && product.images[1] ? "scale-0 opacity-0" : "scale-100"
                )}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              {product.images[1] && (
                <Image
                  src={product.images[1]}
                  alt={product.name}
                  fill
                  className={cn(
                    "object-cover transition-transform duration-700",
                    hovered ? "scale-100 opacity-100" : "scale-110 opacity-0"
                  )}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              )}

              <div className="absolute top-3 left-3 flex flex-col gap-2">
                {product.isNew && <Badge variant="new">Nuevo</Badge>}
                {product.isLimited && <Badge variant="limited">Limitada</Badge>}
                {discount > 0 && <Badge variant="sale">-{discount}%</Badge>}
              </div>

              {product.stock <= 5 && product.stock > 0 && (
                <div className="absolute top-3 right-3">
                  <Badge variant="gold">¡Últimas {product.stock}!</Badge>
                </div>
              )}
            </div>
          </Link>

          <motion.div
            initial={false}
            animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 8 }}
            className="absolute right-3 bottom-[calc(100%-3rem)] left-3 flex justify-center gap-2"
          >
            <ActionBtn
              icon={ShoppingCart}
              label="Agregar al carrito"
              onClick={() => addItem(product)}
            />
            <ActionBtn
              icon={Heart}
              label="Favoritos"
              active={favorited}
              onClick={() => toggleFavorite(product)}
            />
            <ActionBtn
              icon={FileText}
              label="Cotización"
              onClick={() => addToQuote(product)}
            />
            <ActionBtn
              icon={Eye}
              label="Vista rápida"
              onClick={() => setQuickView(true)}
            />
            <ActionBtn icon={Share2} label="Compartir" onClick={handleShare} />
          </motion.div>

          <div className="p-5">
            <p className="text-xs font-medium tracking-wider text-rosa-vintage uppercase">
              {product.category}
            </p>
            <Link href={`/tienda/${product.slug}`}>
              <h3 className="mt-1 font-display text-lg leading-snug text-gray-800 transition-colors hover:text-rosa-vintage">
                {product.name}
              </h3>
            </Link>
            <p className="mt-1 line-clamp-2 text-sm text-gray-500">
              {product.shortDescription}
            </p>

            <div className="mt-3 flex items-center justify-between">
              <StarRating rating={product.rating} reviewCount={product.reviewCount} showValue />
              <span className="text-xs text-gray-400">{product.sold} vendidos</span>
            </div>

            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-lg font-semibold text-rosa-vintage">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-gray-400 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            <p className="mt-2 text-xs text-gray-400">
              {product.stock > 0 ? (
                <span className="text-green-600">En stock ({product.stock})</span>
              ) : (
                <span className="text-red-400">Agotado</span>
              )}
            </p>
          </div>
        </div>
      </motion.article>

      <QuickViewModal
        product={product}
        open={quickView}
        onClose={() => setQuickView(false)}
      />
    </>
  );
}

function ActionBtn({
  icon: Icon,
  label,
  onClick,
  active,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  onClick: () => void;
  active?: boolean;
}) {
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        onClick();
      }}
      className={cn(
        "flex h-9 w-9 items-center justify-center rounded-full bg-blanco-puro/90 shadow-soft backdrop-blur-sm transition-all hover:bg-rosa-vintage hover:text-white",
        active && "bg-rosa-vintage text-white"
      )}
      aria-label={label}
    >
      <Icon className="h-4 w-4" />
    </button>
  );
}
