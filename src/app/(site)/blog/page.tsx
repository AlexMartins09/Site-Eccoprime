import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import BlogList from "@/components/blog/BlogList";
import { getAllPosts } from "@/lib/blog-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog | Educação Cristã, Bilinguismo e Família",
  description:
    "Artigos sobre educação cristã, bilinguismo, família e tecnologia na educação, escritos pela equipe pedagógica da Eccoprime.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Conteúdo para famílias que buscam uma educação com propósito"
        description="Reflexões e orientações práticas sobre educação cristã, bilinguismo e o papel da família na formação dos filhos."
        breadcrumb={[{ name: "Blog", url: "/blog" }]}
      />
      <section className="bg-cream-50 py-24 sm:py-32">
        <Container>
          <BlogList posts={posts} />
        </Container>
      </section>
    </>
  );
}
