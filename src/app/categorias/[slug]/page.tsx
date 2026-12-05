import { notFound } from "next/navigation";
import Link from "next/link";
import { categories } from "@/lib/data/categories";
import { getProductsByCategory } from "@/lib/data/products";
import { ProductCard } from "@/components/shop/ProductCard";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const categoryProducts = getProductsByCategory(slug);

  return (
    <div className="pt-28 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav className="mb-8 text-sm text-gray-400">
          <Link href="/" className="hover:text-rosa-vintage">Inicio</Link>
          {" / "}
          <Link href="/categorias" className="hover:text-rosa-vintage">Categorías</Link>
          {" / "}
          <span className="text-gray-600">{category.name}</span>
        </nav>

        <h1 className="font-display text-4xl text-gray-800 sm:text-5xl">
          {category.name}
        </h1>
        <p className="mt-4 max-w-2xl text-gray-500">{category.description}</p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categoryProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {categoryProducts.length === 0 && (
          <p className="py-16 text-center text-gray-400">
            Próximamente nuevos productos en esta categoría.
          </p>
        )}
      </div>
    </div>
  );
}
