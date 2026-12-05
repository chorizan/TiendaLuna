"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/lib/data/categories";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";

export function CategoriesSection() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center">
          <p className="text-sm font-medium tracking-widest text-rosa-vintage uppercase">
            Explora
          </p>
          <h2 className="mt-3 font-display text-3xl text-gray-800 sm:text-4xl lg:text-5xl">
            Nuestras categorías
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-500">
            Cada categoría es un universo de posibilidades, curado con la misma
            dedicación que una boutique parisina.
          </p>
        </FadeIn>

        <StaggerContainer className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((category) => (
            <StaggerItem key={category.id}>
              <Link
                href={`/categorias/${category.slug}`}
                className="group relative block overflow-hidden rounded-3xl shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-medium"
              >
                <div className="relative aspect-[4/5]">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent transition-opacity duration-500 group-hover:from-rosa-vintage/60" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <div className="flex items-end justify-between">
                      <div>
                        <h3 className="font-display text-xl sm:text-2xl">
                          {category.name}
                        </h3>
                        <p className="mt-1 text-sm text-white/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          {category.description}
                        </p>
                        <p className="mt-2 text-xs tracking-wider uppercase">
                          {category.productCount} productos
                        </p>
                      </div>
                      <ArrowUpRight className="h-5 w-5 translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                    </div>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
