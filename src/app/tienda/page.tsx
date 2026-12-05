"use client";

import { useState } from "react";
import { products } from "@/lib/data/products";
import { ProductCard } from "@/components/shop/ProductCard";
import { FadeIn } from "@/components/ui/FadeIn";
import { cn } from "@/lib/utils";

const filters = [
  { id: "all", label: "Todos" },
  { id: "new", label: "Nuevos" },
  { id: "limitada", label: "Ediciones limitadas" },
  { id: "sale", label: "En oferta" },
];

export default function TiendaPage() {
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("featured");

  let filtered = [...products];

  if (filter === "new") filtered = filtered.filter((p) => p.isNew);
  if (filter === "limitada") filtered = filtered.filter((p) => p.isLimited);
  if (filter === "sale") filtered = filtered.filter((p) => p.originalPrice);

  if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);
  if (sort === "rating") filtered.sort((a, b) => b.rating - a.rating);
  if (sort === "sold") filtered.sort((a, b) => b.sold - a.sold);

  return (
    <div className="pt-28 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="text-sm font-medium tracking-widest text-rosa-vintage uppercase">
            Catálogo completo
          </p>
          <h1 className="mt-3 font-display text-4xl text-gray-800 sm:text-5xl">
            Tienda
          </h1>
          <p className="mt-4 max-w-2xl text-gray-500">
            Explora nuestra colección completa de piezas artesanales, seleccionadas
            para quienes buscan belleza en cada detalle.
          </p>
        </FadeIn>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-all",
                  filter === f.id
                    ? "bg-rosa-vintage text-white shadow-soft"
                    : "bg-rosa-pastel/50 text-rosa-vintage hover:bg-rosa-pastel"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-2xl border border-rosa-pastel bg-blanco-puro px-4 py-2.5 text-sm text-gray-700 focus:border-rosa-vintage focus:outline-none"
            aria-label="Ordenar productos"
          >
            <option value="featured">Destacados</option>
            <option value="price-asc">Precio: menor a mayor</option>
            <option value="price-desc">Precio: mayor a menor</option>
            <option value="rating">Mejor valorados</option>
            <option value="sold">Más vendidos</option>
          </select>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-16 text-center text-gray-400">
            No hay productos con este filtro.
          </p>
        )}
      </div>
    </div>
  );
}
