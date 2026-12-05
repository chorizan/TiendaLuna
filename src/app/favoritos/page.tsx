"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useFavorites } from "@/context/FavoritesContext";
import { ProductCard } from "@/components/shop/ProductCard";
import { Button } from "@/components/ui/Button";

export default function FavoritosPage() {
  const { favorites } = useFavorites();

  return (
    <div className="pt-28 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Heart className="h-8 w-8 fill-rosa-vintage text-rosa-vintage" />
          <h1 className="font-display text-4xl text-gray-800">Mis favoritos</h1>
        </div>

        {favorites.length === 0 ? (
          <div className="mt-16 rounded-3xl bg-rosa-pastel/30 p-12 text-center">
            <Heart className="mx-auto h-16 w-16 text-rosa-pastel" />
            <p className="mt-4 text-gray-500">Aún no tienes productos favoritos.</p>
            <Button variant="primary" asLink href="/tienda" className="mt-6">
              Explorar tienda
            </Button>
          </div>
        ) : (
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {favorites.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
