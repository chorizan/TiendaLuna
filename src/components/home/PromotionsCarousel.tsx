"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { promotions } from "@/lib/data/content";
import { FadeIn } from "@/components/ui/FadeIn";

export function PromotionsCarousel() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % promotions.length);
  const prev = () => setCurrent((c) => (c - 1 + promotions.length) % promotions.length);

  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center">
          <p className="text-sm font-medium tracking-widest text-rosa-vintage uppercase">
            Ofertas especiales
          </p>
          <h2 className="mt-3 font-display text-3xl text-gray-800 sm:text-4xl">
            Promociones
          </h2>
        </FadeIn>

        <div className="relative mt-12 overflow-hidden rounded-3xl shadow-medium">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.5 }}
              className="relative aspect-[21/9] min-h-[280px] sm:min-h-[360px]"
            >
              <Image
                src={promotions[current].image}
                alt={promotions[current].title}
                fill
                className="object-cover"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-center p-8 sm:p-16">
                <span className="inline-flex w-fit rounded-full bg-rosa-vintage px-4 py-1 text-sm font-bold text-white">
                  {promotions[current].discount}
                </span>
                <h3 className="mt-4 max-w-lg font-display text-2xl text-white sm:text-4xl">
                  {promotions[current].title}
                </h3>
                <p className="mt-2 max-w-md text-sm text-white/80 sm:text-base">
                  {promotions[current].subtitle}
                </p>
                <Link
                  href={promotions[current].link}
                  className="mt-6 inline-flex w-fit rounded-full bg-blanco-puro px-8 py-3 text-sm font-semibold text-rosa-vintage transition-all hover:bg-rosa-pastel"
                >
                  Descubrir ahora
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          <button
            onClick={prev}
            className="absolute top-1/2 left-4 -translate-y-1/2 rounded-full bg-blanco-puro/80 p-3 shadow-soft backdrop-blur-sm transition-all hover:bg-blanco-puro"
            aria-label="Anterior"
          >
            <ChevronLeft className="h-5 w-5 text-rosa-vintage" />
          </button>
          <button
            onClick={next}
            className="absolute top-1/2 right-4 -translate-y-1/2 rounded-full bg-blanco-puro/80 p-3 shadow-soft backdrop-blur-sm transition-all hover:bg-blanco-puro"
            aria-label="Siguiente"
          >
            <ChevronRight className="h-5 w-5 text-rosa-vintage" />
          </button>

          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
            {promotions.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all ${
                  i === current ? "w-8 bg-blanco-puro" : "w-2 bg-blanco-puro/50"
                }`}
                aria-label={`Promoción ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
