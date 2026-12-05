import Image from "next/image";
import Link from "next/link";
import { promotions } from "@/lib/data/content";
import { products } from "@/lib/data/products";
import { ProductCard } from "@/components/shop/ProductCard";

export default function PromocionesPage() {
  const onSale = products.filter((p) => p.originalPrice);

  return (
    <div className="pt-28 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-medium tracking-widest text-rosa-vintage uppercase">
          Ofertas
        </p>
        <h1 className="mt-3 font-display text-4xl text-gray-800 sm:text-5xl">
          Promociones
        </h1>

        <div className="mt-16 space-y-8">
          {promotions.map((promo) => (
            <div
              key={promo.id}
              className="relative overflow-hidden rounded-3xl shadow-medium"
            >
              <div className="relative aspect-[21/9] min-h-[240px]">
                <Image
                  src={promo.image}
                  alt={promo.title}
                  fill
                  className="object-cover"
                  sizes="100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-center p-8 sm:p-12">
                  <span className="inline-flex w-fit rounded-full bg-rosa-vintage px-4 py-1 text-sm font-bold text-white">
                    {promo.discount}
                  </span>
                  <h2 className="mt-4 font-display text-2xl text-white sm:text-3xl">
                    {promo.title}
                  </h2>
                  <p className="mt-2 max-w-md text-white/80">{promo.subtitle}</p>
                  <Link
                    href="/tienda"
                    className="mt-4 inline-flex w-fit rounded-full bg-blanco-puro px-6 py-2.5 text-sm font-semibold text-rosa-vintage"
                  >
                    Ver productos
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <h2 className="mt-20 font-display text-2xl text-gray-800">Productos en oferta</h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {onSale.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
