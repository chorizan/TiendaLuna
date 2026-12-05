import Link from "next/link";
import Image from "next/image";
import { categories } from "@/lib/data/categories";

export default function CategoriasPage() {
  return (
    <div className="pt-28 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-medium tracking-widest text-rosa-vintage uppercase">
          Explorar
        </p>
        <h1 className="mt-3 font-display text-4xl text-gray-800 sm:text-5xl">
          Categorías
        </h1>
        <p className="mt-4 max-w-2xl text-gray-500">
          Navega por nuestras colecciones cuidadosamente curadas.
        </p>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/categorias/${cat.slug}`}
              className="group overflow-hidden rounded-3xl bg-blanco-puro shadow-soft transition-all hover:-translate-y-1 hover:shadow-medium"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6">
                <h2 className="font-display text-xl text-gray-800 group-hover:text-rosa-vintage">
                  {cat.name}
                </h2>
                <p className="mt-2 text-sm text-gray-500">{cat.description}</p>
                <p className="mt-3 text-xs font-medium text-rosa-vintage">
                  {cat.productCount} productos →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
