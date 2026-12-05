"use client";

import Image from "next/image";
import { testimonials } from "@/lib/data/content";
import { StarRating } from "@/components/ui/StarRating";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";

export function TestimonialsSection() {
  return (
    <section className="bg-rosa-pastel/30 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center">
          <p className="text-sm font-medium tracking-widest text-rosa-vintage uppercase">
            Testimonios
          </p>
          <h2 className="mt-3 font-display text-3xl text-gray-800 sm:text-4xl">
            Lo que dicen nuestras clientas
          </h2>
        </FadeIn>

        <StaggerContainer className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t) => (
            <StaggerItem key={t.id}>
              <div className="flex h-full flex-col rounded-3xl bg-blanco-puro p-6 shadow-soft transition-shadow hover:shadow-medium">
                <StarRating rating={t.rating} size="md" />
                <p className="mt-4 flex-1 text-sm leading-relaxed text-gray-600">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3 border-t border-rosa-pastel pt-4">
                  <div className="relative h-10 w-10 overflow-hidden rounded-full">
                    <Image
                      src={t.avatar}
                      alt={t.name}
                      fill
                      className="object-cover"
                      sizes="40px"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.role}</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
