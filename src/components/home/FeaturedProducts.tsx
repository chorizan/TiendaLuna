"use client";

import { products } from "@/lib/data/products";
import { ProductCard } from "@/components/shop/ProductCard";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";

export function FeaturedProducts() {
  const featured = products.slice(0, 8);

  return (
    <section className="bg-blanco-puro py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div>
            <p className="text-sm font-medium tracking-widest text-rosa-vintage uppercase">
              Selección curada
            </p>
            <h2 className="mt-3 font-display text-3xl text-gray-800 sm:text-4xl">
              Productos destacados
            </h2>
            <p className="mt-2 max-w-lg text-gray-500">
              Cada pieza es una obra de exhibición, pensada para quienes aprecian
              la belleza en los detalles.
            </p>
          </div>
          <Button variant="outline" asLink href="/tienda">
            Ver todos
          </Button>
        </FadeIn>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {featured.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
