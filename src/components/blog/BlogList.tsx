"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, Calendar, Clock, ArrowRight, Newspaper, Play } from "lucide-react";
import Reveal from "@/components/animations/Reveal";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { BLOG_CATEGORIES } from "@/lib/content";
import type { BlogPost } from "@/lib/blog-store";
import { cn } from "@/lib/utils";

const dateFormatter = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "long", year: "numeric" });

export default function BlogList({ posts }: { posts: BlogPost[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory = !category || post.category === category;
      const matchesQuery =
        !query ||
        post.title.toLowerCase().includes(query.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [posts, query, category]);

  return (
    <div>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary-900/40" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar artigos..."
            aria-label="Buscar artigos no blog"
            className="w-full rounded-full border border-primary-950/12 bg-white py-3 pl-11 pr-4 text-sm text-primary-950 placeholder:text-primary-950/40 focus:border-primary-600 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setCategory(null)}
            className={cn(
              "rounded-full px-4 py-2 text-xs font-semibold tracking-wide uppercase transition-colors",
              category === null
                ? "bg-primary-900 text-cream-50"
                : "bg-primary-900/5 text-primary-900/60 hover:bg-primary-900/10"
            )}
          >
            Todos
          </button>
          {BLOG_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={cn(
                "rounded-full px-4 py-2 text-xs font-semibold tracking-wide uppercase transition-colors",
                category === cat
                  ? "bg-primary-900 text-cream-50"
                  : "bg-primary-900/5 text-primary-900/60 hover:bg-primary-900/10"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-16 text-center text-primary-900/60">
          Nenhum artigo encontrado para essa busca.
        </p>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post, index) => (
            <Reveal key={post.slug} delay={(index % 6) * 0.06}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-primary-950/8 bg-white shadow-[0_20px_60px_-35px_rgba(20,35,26,0.25)] transition-all duration-300 hover:-translate-y-1.5"
              >
                <div className="relative aspect-video w-full overflow-hidden">
                  {post.coverImageUrl ? (
                    <Image
                      src={post.coverImageUrl}
                      alt={post.title}
                      fill
                      sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <ImagePlaceholder icon={Newspaper} label={post.category} tone="cream" className="h-full w-full" />
                  )}
                  {post.videoUrl && (
                    <span className="absolute inset-0 flex items-center justify-center bg-primary-950/20">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-primary-900 shadow-lg">
                        <Play className="ml-0.5 h-5 w-5" fill="currentColor" />
                      </span>
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-semibold tracking-wide text-primary-700 uppercase">
                    {post.category}
                  </span>
                  <h2 className="mt-2 font-serif text-xl font-medium leading-snug text-primary-950">
                    {post.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-primary-900/65">
                    {post.excerpt}
                  </p>
                  <div className="mt-5 flex items-center gap-4 text-xs text-primary-900/50">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" aria-hidden />
                      {dateFormatter.format(new Date(post.date))}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" aria-hidden />
                      {post.readingTime}
                    </span>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary-700">
                    Ler artigo
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
