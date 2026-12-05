"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import {
  ShoppingCart,
  Heart,
  FileText,
  Share2,
  Minus,
  Plus,
  ChevronDown,
  Truck,
  Shield,
  RotateCcw,
} from "lucide-react";
import { getProductBySlug, getRelatedProducts, products } from "@/lib/data/products";
import { ProductCard } from "@/components/shop/ProductCard";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { StarRating } from "@/components/ui/StarRating";
import { FadeIn } from "@/components/ui/FadeIn";
import { useCart } from "@/context/CartContext";
import { useFavorites } from "@/context/FavoritesContext";
import { useQuotes } from "@/context/QuotesContext";
import { formatPrice, calculateDiscount, cn } from "@/lib/utils";

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const product = getProductBySlug(slug);

  if (!product) notFound();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]?.name);
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0]);
  const [quantity, setQuantity] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const { addItem } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { addItem: addToQuote } = useQuotes();

  const related = getRelatedProducts(product);
  const discount = product.originalPrice
    ? calculateDiscount(product.price, product.originalPrice)
    : 0;

  const faqs = [
    {
      q: "¿Cuánto tarda el envío?",
      a: "El envío estándar tarda de 2 a 5 días hábiles en Lima y de 5 a 10 días en provincias.",
    },
    {
      q: "¿Puedo devolver el producto?",
      a: "Sí, aceptamos devoluciones dentro de los 15 días posteriores a la recepción, siempre que el producto esté en perfectas condiciones.",
    },
    {
      q: "¿Los productos son artesanales?",
      a: "Todos nuestros productos son elaborados o seleccionados artesanalmente, con materiales de la más alta calidad.",
    },
  ];

  return (
    <div className="pt-28 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav className="mb-8 text-sm text-gray-400">
          <Link href="/" className="hover:text-rosa-vintage">Inicio</Link>
          {" / "}
          <Link href="/tienda" className="hover:text-rosa-vintage">Tienda</Link>
          {" / "}
          <span className="text-gray-600">{product.name}</span>
        </nav>

        <div className="grid gap-12 lg:grid-cols-2">
          <FadeIn direction="right">
            <div className="space-y-4">
              <div
                className={cn(
                  "relative aspect-square overflow-hidden rounded-3xl bg-rosa-pastel/30",
                  zoomed && "cursor-zoom-out"
                )}
                onClick={() => setZoomed(!zoomed)}
              >
                <motion.div
                  animate={{ scale: zoomed ? 1.5 : 1 }}
                  transition={{ duration: 0.3 }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={product.images[selectedImage]}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                  />
                </motion.div>
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.isNew && <Badge variant="new">Nuevo</Badge>}
                  {product.isLimited && <Badge variant="limited">Limitada</Badge>}
                  {discount > 0 && <Badge variant="sale">-{discount}%</Badge>}
                </div>
              </div>

              {product.images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={cn(
                        "relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 transition-all",
                        i === selectedImage
                          ? "border-rosa-vintage shadow-soft"
                          : "border-transparent opacity-60 hover:opacity-100"
                      )}
                    >
                      <Image src={img} alt="" fill className="object-cover" sizes="80px" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </FadeIn>

          <FadeIn direction="left">
            <p className="text-sm font-medium tracking-wider text-rosa-vintage uppercase">
              {product.category}
              {product.collection && ` · ${product.collection}`}
            </p>
            <h1 className="mt-2 font-display text-3xl text-gray-800 sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-4 flex items-center gap-4">
              <StarRating rating={product.rating} reviewCount={product.reviewCount} showValue size="md" />
              <span className="text-sm text-gray-400">{product.sold} vendidos</span>
            </div>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="text-3xl font-semibold text-rosa-vintage">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-gray-400 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            <p className="mt-6 leading-relaxed text-gray-600">{product.shortDescription}</p>

            {product.colors && (
              <div className="mt-8">
                <p className="mb-3 text-sm font-medium text-gray-700">
                  Color: {selectedColor}
                </p>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={cn(
                        "h-10 w-10 rounded-full border-2 transition-all",
                        selectedColor === color.name
                          ? "border-rosa-vintage scale-110 shadow-soft"
                          : "border-transparent"
                      )}
                      style={{ backgroundColor: color.hex }}
                      aria-label={color.name}
                    />
                  ))}
                </div>
              </div>
            )}

            {product.sizes && (
              <div className="mt-6">
                <p className="mb-3 text-sm font-medium text-gray-700">Tamaño</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        "rounded-full border px-5 py-2 text-sm transition-all",
                        selectedSize === size
                          ? "border-rosa-vintage bg-rosa-pastel text-rosa-vintage"
                          : "border-rosa-pastel text-gray-600 hover:border-rosa-vintage"
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6">
              <p className="mb-3 text-sm font-medium text-gray-700">Cantidad</p>
              <div className="inline-flex items-center gap-3 rounded-full border border-rosa-pastel px-2">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="rounded-full p-2 hover:bg-rosa-pastel"
                  aria-label="Disminuir"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="rounded-full p-2 hover:bg-rosa-pastel"
                  aria-label="Aumentar"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <span className="ml-4 text-sm text-gray-400">
                {product.stock > 0 ? `${product.stock} disponibles` : "Agotado"}
              </span>
            </div>

            <div className="mt-8 space-y-3">
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                onClick={() => addItem(product, quantity, selectedColor, selectedSize)}
                disabled={product.stock === 0}
              >
                <ShoppingCart className="h-5 w-5" />
                Agregar al carrito
              </Button>
              <div className="grid grid-cols-3 gap-3">
                <Button
                  variant="outline"
                  onClick={() => toggleFavorite(product)}
                >
                  <Heart className={cn("h-4 w-4", isFavorite(product.id) && "fill-rosa-vintage")} />
                  Favoritos
                </Button>
                <Button variant="outline" onClick={() => addToQuote(product, quantity)}>
                  <FileText className="h-4 w-4" />
                  Cotizar
                </Button>
                <Button variant="outline" onClick={() => navigator.clipboard.writeText(window.location.href)}>
                  <Share2 className="h-4 w-4" />
                  Compartir
                </Button>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 rounded-2xl bg-rosa-pastel/30 p-4">
              {[
                { icon: Truck, text: "Envío gratis +S/200" },
                { icon: Shield, text: "Compra segura" },
                { icon: RotateCcw, text: "15 días devolución" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex flex-col items-center gap-2 text-center">
                  <Icon className="h-5 w-5 text-rosa-vintage" />
                  <span className="text-xs text-gray-600">{text}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        <div className="mt-20 space-y-16">
          <ProductDetails product={product} />
          <FAQSection faqs={faqs} openFaq={openFaq} setOpenFaq={setOpenFaq} />

          {related.length > 0 && (
            <section>
              <h2 className="font-display text-2xl text-gray-800 sm:text-3xl">
                Productos relacionados
              </h2>
              <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {related.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

function ProductDetails({ product }: { product: (typeof products)[0] }) {
  const sections = [
    { title: "Descripción", content: product.description },
    { title: "Características", items: product.features },
    { title: "Beneficios", items: product.benefits },
    { title: "Materiales", items: product.materials },
    { title: "Modo de uso", content: product.usage },
  ];

  return (
    <div className="grid gap-8 md:grid-cols-2">
      {sections.map((section) => (
        <div key={section.title} className="rounded-3xl bg-blanco-puro p-8 shadow-soft">
          <h3 className="font-display text-xl text-gray-800">{section.title}</h3>
          {"content" in section && section.content && (
            <p className="mt-4 text-sm leading-relaxed text-gray-600">{section.content}</p>
          )}
          {"items" in section && section.items && (
            <ul className="mt-4 space-y-2">
              {section.items.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rosa-vintage" />
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}

function FAQSection({
  faqs,
  openFaq,
  setOpenFaq,
}: {
  faqs: { q: string; a: string }[];
  openFaq: number | null;
  setOpenFaq: (i: number | null) => void;
}) {
  return (
    <section>
      <h2 className="font-display text-2xl text-gray-800 sm:text-3xl">
        Preguntas frecuentes
      </h2>
      <div className="mt-6 space-y-3">
        {faqs.map((faq, i) => (
          <div key={i} className="overflow-hidden rounded-2xl border border-rosa-pastel bg-blanco-puro">
            <button
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
              className="flex w-full items-center justify-between px-6 py-4 text-left"
            >
              <span className="font-medium text-gray-800">{faq.q}</span>
              <ChevronDown
                className={cn(
                  "h-5 w-5 text-rosa-vintage transition-transform",
                  openFaq === i && "rotate-180"
                )}
              />
            </button>
            {openFaq === i && (
              <div className="border-t border-rosa-pastel px-6 py-4 text-sm text-gray-600">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
