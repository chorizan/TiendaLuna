import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/lib/data/content";

export default function BlogPage() {
  return (
    <div className="pt-28 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-medium tracking-widest text-rosa-vintage uppercase">
          Blog
        </p>
        <h1 className="mt-3 font-display text-4xl text-gray-800 sm:text-5xl">
          Inspiración & Novedades
        </h1>
        <p className="mt-4 max-w-2xl text-gray-500">
          Consejos, tendencias e historias detrás de nuestras colecciones.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group overflow-hidden rounded-3xl bg-blanco-puro shadow-soft transition-all hover:-translate-y-1 hover:shadow-medium"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span className="rounded-full bg-rosa-pastel px-3 py-1 font-medium text-rosa-vintage">
                    {post.category}
                  </span>
                  <time dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString("es-PE", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="mt-3 font-display text-xl text-gray-800 group-hover:text-rosa-vintage">
                  {post.title}
                </h2>
                <p className="mt-2 line-clamp-3 text-sm text-gray-500">{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
