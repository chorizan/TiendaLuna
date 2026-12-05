"use client";

import Link from "next/link";
import Image from "next/image";
import { blogPosts } from "@/lib/data/content";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";

export function BlogPreview() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center">
          <p className="text-sm font-medium tracking-widest text-rosa-vintage uppercase">
            Inspiración
          </p>
          <h2 className="mt-3 font-display text-3xl text-gray-800 sm:text-4xl">
            Del blog
          </h2>
        </FadeIn>

        <StaggerContainer className="mt-16 grid gap-8 md:grid-cols-3">
          {blogPosts.map((post) => (
            <StaggerItem key={post.id}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block overflow-hidden rounded-3xl bg-blanco-puro shadow-soft transition-all hover:-translate-y-1 hover:shadow-medium"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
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
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="mt-3 font-display text-lg leading-snug text-gray-800 transition-colors group-hover:text-rosa-vintage">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-gray-500">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
