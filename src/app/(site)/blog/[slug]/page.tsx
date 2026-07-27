import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, Newspaper, ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import Breadcrumb from "@/components/layout/Breadcrumb";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import LeadSection from "@/components/home/LeadSection";
import JsonLd from "@/components/seo/JsonLd";
import { articleSchema } from "@/lib/schema";
import { getAllPosts, getPostBySlug } from "@/lib/blog-store";
import { extractYouTubeId } from "@/lib/youtube";
import { getRelatedSiteLinks } from "@/lib/blog-related-links";
import { SITE } from "@/lib/constants";
import ShareButtons from "@/components/blog/ShareButtons";

export const dynamic = "force-dynamic";

const dateFormatter = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "long", year: "numeric" });

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.metaDescription,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.metaDescription,
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const relatedPosts = getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);
  const relatedSiteLinks = getRelatedSiteLinks(post.category);
  const postUrl = `${SITE.url}/blog/${post.slug}`;

  return (
    <>
      <JsonLd
        data={articleSchema({
          title: post.title,
          description: post.metaDescription,
          slug: post.slug,
          date: post.date,
        })}
      />

      <article className="bg-cream-50 pb-24 pt-36 sm:pt-44">
        <Container className="max-w-3xl">
          <Breadcrumb
            items={[
              { name: "Blog", url: "/blog" },
              { name: post.title, url: `/blog/${post.slug}` },
            ]}
          />

          <span className="mt-6 inline-block rounded-full bg-primary-800/5 px-4 py-1.5 text-xs font-semibold tracking-[0.15em] text-primary-700 uppercase">
            {post.category}
          </span>

          <h1 className="mt-5 text-balance font-serif text-4xl font-medium leading-[1.15] text-primary-950 sm:text-5xl">
            {post.title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-5 text-sm text-primary-900/55">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" aria-hidden />
                {dateFormatter.format(new Date(post.date))}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" aria-hidden />
                {post.readingTime}
              </span>
            </div>
            <ShareButtons url={postUrl} title={post.title} />
          </div>

          {(() => {
            const youtubeId = post.videoUrl ? extractYouTubeId(post.videoUrl) : null;
            if (youtubeId) {
              return (
                <div className="mt-10 aspect-video w-full overflow-hidden rounded-3xl">
                  <iframe
                    className="h-full w-full"
                    src={`https://www.youtube.com/embed/${youtubeId}?cc_load_policy=0&rel=0&modestbranding=1`}
                    title={post.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              );
            }
            if (post.coverImageUrl) {
              return (
                <div className="relative mt-10 h-[300px] w-full overflow-hidden rounded-3xl bg-cream-200 sm:h-[420px]">
                  <Image
                    src={post.coverImageUrl}
                    alt={post.title}
                    fill
                    sizes="(min-width: 1024px) 768px, 100vw"
                    className="object-contain"
                    priority
                  />
                </div>
              );
            }
            return (
              <ImagePlaceholder
                icon={Newspaper}
                label={post.category}
                tone="primary"
                className="mt-10 aspect-video w-full rounded-3xl"
              />
            );
          })()}

          <div className="prose-eccoprime mt-10 flex flex-col gap-5">
            {post.content.map((paragraph, index) => (
              <p key={index} className="text-lg leading-relaxed text-primary-900/80">
                {paragraph}
              </p>
            ))}
          </div>

          {relatedSiteLinks.length > 0 && (
            <div className="mt-16 border-t border-primary-950/8 pt-10">
              <h2 className="font-serif text-2xl font-medium text-primary-950">
                Continue explorando a Eccoprime
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {relatedSiteLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group flex flex-col gap-1.5 rounded-2xl border border-primary-950/8 bg-white p-5 transition-colors hover:border-primary-600/40"
                  >
                    <span className="flex items-center gap-2 font-serif text-lg font-medium text-primary-950">
                      {link.label}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                    </span>
                    <span className="text-sm leading-relaxed text-primary-900/60">
                      {link.description}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {relatedPosts.length > 0 && (
            <div className="mt-16 border-t border-primary-950/8 pt-10">
              <h2 className="font-serif text-2xl font-medium text-primary-950">
                Continue lendo
              </h2>
              <div className="mt-6 flex flex-col gap-4">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/blog/${related.slug}`}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-primary-950/8 bg-white p-5 transition-colors hover:border-primary-600/40"
                  >
                    <span>
                      <span className="block text-xs font-semibold tracking-wide text-primary-700 uppercase">
                        {related.category}
                      </span>
                      <span className="mt-1 block font-serif text-lg font-medium text-primary-950">
                        {related.title}
                      </span>
                    </span>
                    <ArrowRight className="h-5 w-5 shrink-0 text-primary-700 transition-transform group-hover:translate-x-1" aria-hidden />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </Container>
      </article>

      <LeadSection
        id="agendar-blog"
        eyebrow="Gostou do que leu?"
        title="Conheça a Eccoprime de perto"
        description="Agende uma visita e veja como colocamos esses valores em prática todos os dias."
      />
    </>
  );
}
