"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-rosa-pastel/60 via-blanco-marfil to-champagne/40" />

      <div className="absolute top-20 right-0 h-96 w-96 rounded-full bg-rosa-empolvado/20 blur-3xl" />
      <div className="absolute bottom-20 left-0 h-80 w-80 rounded-full bg-champagne/30 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-32 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-0">
        <FadeIn direction="right" className="order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full bg-blanco-puro/80 px-4 py-2 shadow-soft backdrop-blur-sm"
          >
            <Sparkles className="h-4 w-4 text-dorado-suave" />
            <span className="text-xs font-medium tracking-wider text-rosa-vintage uppercase">
              Colección Primavera Eterna
            </span>
          </motion.div>

          <h1 className="font-display text-4xl leading-tight font-light text-gray-800 sm:text-5xl lg:text-6xl xl:text-7xl">
            Donde cada detalle
            <span className="mt-2 block text-rosa-vintage italic">
              cuenta una historia
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-gray-500 sm:text-lg">
            Descubre piezas artesanales seleccionadas con amor. Una experiencia de
            compra que combina la elegancia vintage con la sofisticación contemporánea.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <Button variant="primary" size="lg" asLink href="/tienda">
              Comprar ahora
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="lg" asLink href="/cotizaciones">
              Solicitar cotización
            </Button>
            <Button variant="champagne" size="lg" asLink href="/tienda">
              Ver catálogo
            </Button>
          </div>

          <div className="mt-12 flex items-center gap-8">
            {[
              { value: "500+", label: "Clientes felices" },
              { value: "4.9★", label: "Valoración" },
              { value: "100%", label: "Artesanal" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl text-rosa-vintage">{stat.value}</p>
                <p className="text-xs text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn direction="left" delay={0.2} className="order-1 lg:order-2">
          <div className="relative mx-auto aspect-[4/5] max-w-lg">
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative h-full w-full overflow-hidden rounded-[2rem] shadow-medium"
            >
              <Image
                src="https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&q=80"
                alt="Producto destacado Luna"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rosa-vintage/20 to-transparent" />
            </motion.div>

            <motion.div
              animate={{ rotate: [0, 5, 0, -5, 0] }}
              transition={{ duration: 8, repeat: Infinity }}
              className="absolute -top-6 -right-6 hidden h-24 w-24 overflow-hidden rounded-2xl shadow-soft sm:block"
            >
              <Image
                src="https://images.unsplash.com/photo-1490750967868-88aa4486cfe2?w=200&q=80"
                alt="Decoración floral"
                fill
                className="object-cover"
                sizes="96px"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
              className="absolute -bottom-4 -left-4 rounded-2xl bg-blanco-puro/90 p-4 shadow-medium backdrop-blur-sm sm:-bottom-6 sm:-left-6"
            >
              <p className="text-xs text-gray-400">Desde</p>
              <p className="font-display text-2xl text-rosa-vintage">S/ 69.90</p>
            </motion.div>
          </div>
        </FadeIn>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="h-10 w-6 rounded-full border-2 border-rosa-vintage/40 p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mx-auto h-2 w-1 rounded-full bg-rosa-vintage"
          />
        </div>
      </motion.div>
    </section>
  );
}
