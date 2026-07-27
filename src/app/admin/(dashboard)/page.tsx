import Link from "next/link";
import { Plus, Pencil, Calendar } from "lucide-react";
import { getAllPosts } from "@/lib/blog-store";
import DeletePostButton from "@/components/admin/DeletePostButton";

export const dynamic = "force-dynamic";

const dateFormatter = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "long", year: "numeric" });

export default function AdminDashboardPage() {
  const posts = getAllPosts();

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-medium text-primary-950">Posts do blog</h1>
          <p className="mt-1 text-sm text-primary-900/60">
            {posts.length} {posts.length === 1 ? "artigo publicado" : "artigos publicados"}
          </p>
        </div>
        <Link
          href="/admin/posts/new"
          className="flex items-center gap-2 rounded-full bg-primary-800 px-5 py-2.5 text-sm font-medium text-cream-50 hover:bg-primary-900"
        >
          <Plus className="h-4 w-4" aria-hidden />
          Novo post
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-primary-950/15 p-12 text-center text-primary-900/50">
          Nenhum post ainda. Clique em &ldquo;Novo post&rdquo; para começar.
        </div>
      ) : (
        <div className="mt-8 flex flex-col gap-3">
          {posts.map((post) => (
            <div
              key={post.slug}
              className="flex items-center justify-between gap-4 rounded-2xl border border-primary-950/8 bg-white p-5"
            >
              <div className="min-w-0">
                <span className="text-xs font-semibold tracking-wide text-primary-700 uppercase">
                  {post.category}
                </span>
                <h2 className="mt-1 truncate font-serif text-lg font-medium text-primary-950">
                  {post.title}
                </h2>
                <span className="mt-1 flex items-center gap-1.5 text-xs text-primary-900/50">
                  <Calendar className="h-3.5 w-3.5" aria-hidden />
                  {dateFormatter.format(new Date(post.date))}
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <Link
                  href={`/admin/posts/${post.slug}/edit`}
                  aria-label={`Editar ${post.title}`}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-primary-700 transition-colors hover:bg-primary-50"
                >
                  <Pencil className="h-4 w-4" />
                </Link>
                <DeletePostButton slug={post.slug} title={post.title} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
