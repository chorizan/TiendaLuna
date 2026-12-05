import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getBlogPostBySlug, blogPosts } from "@/lib/data/content";

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const others = blogPosts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <article className="pt-28 pb-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <nav className="mb-8 text-sm text-gray-400">
          <Link href="/blog" className="hover:text-rosa-vintage">← Volver al blog</Link>
        </nav>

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
          <span>{post.readTime} de lectura</span>
        </div>

        <h1 className="mt-6 font-display text-3xl text-gray-800 sm:text-4xl lg:text-5xl">
          {post.title}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-gray-600">{post.excerpt}</p>

        <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-3xl shadow-soft">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 768px"
            priority
          />
        </div>

        <div className="prose prose-gray mt-12 max-w-none">
          <p className="leading-relaxed text-gray-600">{post.content}</p>
          <p className="mt-6 leading-relaxed text-gray-600">
            En Luna creemos que cada espacio merece ser un refugio de belleza y
            tranquilidad. Nuestras colecciones están diseñadas para inspirarte a
            crear momentos memorables, ya sea regalándote a ti misma o sorprendiendo
            a alguien especial.
          </p>
          <p className="mt-6 leading-relaxed text-gray-600">
            Explora nuestra tienda y descubre piezas que transformarán tu día a día
            en una experiencia extraordinaria.
          </p>
        </div>

        {others.length > 0 && (
          <div className="mt-16 border-t border-rosa-pastel pt-12">
            <h2 className="font-display text-xl text-gray-800">Artículos relacionados</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {others.map((p) => (
                <Link
                  key={p.id}
                  href={`/blog/${p.slug}`}
                  className="group flex gap-4 rounded-2xl p-4 transition-colors hover:bg-rosa-pastel/30"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                    <Image src={p.image} alt={p.title} fill className="object-cover" sizes="80px" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-800 group-hover:text-rosa-vintage">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-xs text-gray-400">{p.readTime}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
