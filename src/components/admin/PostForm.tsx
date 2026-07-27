"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { BLOG_CATEGORIES } from "@/lib/content";
import type { BlogPost } from "@/lib/blog-store";
import ImageUploadField from "@/components/admin/ImageUploadField";

type Props = {
  mode: "create" | "edit";
  initialPost?: BlogPost;
};

const inputClasses =
  "w-full rounded-xl border border-primary-950/12 bg-white px-4 py-3 text-sm text-primary-950 placeholder:text-primary-950/40 focus:border-primary-600 focus:outline-none";
const labelClasses = "mb-1.5 block text-xs font-medium text-primary-900/70";

export default function PostForm({ mode, initialPost }: Props) {
  const router = useRouter();
  const [title, setTitle] = useState(initialPost?.title ?? "");
  const [slug, setSlug] = useState(initialPost?.slug ?? "");
  const [category, setCategory] = useState(initialPost?.category ?? BLOG_CATEGORIES[0]);
  const [date, setDate] = useState(initialPost?.date ?? new Date().toISOString().slice(0, 10));
  const [excerpt, setExcerpt] = useState(initialPost?.excerpt ?? "");
  const [content, setContent] = useState(initialPost?.content.join("\n\n") ?? "");
  const [metaDescription, setMetaDescription] = useState(initialPost?.metaDescription ?? "");
  const [coverImageUrl, setCoverImageUrl] = useState(initialPost?.coverImageUrl ?? "");
  const [videoUrl, setVideoUrl] = useState(initialPost?.videoUrl ?? "");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const payload = {
      title,
      slug: slug || undefined,
      category,
      date,
      excerpt,
      metaDescription,
      coverImageUrl: coverImageUrl || undefined,
      videoUrl: videoUrl || undefined,
      content: content
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean),
    };

    const url = mode === "create" ? "/api/admin/posts" : `/api/admin/posts/${initialPost?.slug}`;
    const method = mode === "create" ? "POST" : "PUT";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Não foi possível salvar o post.");
      setLoading(false);
      return;
    }

    router.push("/admin");
    router.refresh();
  };

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">
      <div>
        <label className={labelClasses}>Título</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className={inputClasses}
          placeholder="Título do artigo"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClasses}>Categoria</label>
          <input
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            list="categories"
            required
            className={inputClasses}
          />
          <datalist id="categories">
            {BLOG_CATEGORIES.map((cat) => (
              <option key={cat} value={cat} />
            ))}
          </datalist>
        </div>
        <div>
          <label className={labelClasses}>Data de publicação</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className={inputClasses}
          />
        </div>
      </div>

      <div>
        <label className={labelClasses}>Resumo (aparece nos cards do blog)</label>
        <textarea
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
          required
          rows={2}
          className={inputClasses}
          placeholder="Um resumo curto e atrativo do artigo"
        />
      </div>

      <div>
        <label className={labelClasses}>
          Conteúdo (separe os parágrafos deixando uma linha em branco entre eles)
        </label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          rows={12}
          className={inputClasses}
          placeholder={"Primeiro parágrafo...\n\nSegundo parágrafo..."}
        />
      </div>

      <div>
        <label className={labelClasses}>Meta description (SEO, até ~160 caracteres)</label>
        <textarea
          value={metaDescription}
          onChange={(e) => setMetaDescription(e.target.value)}
          required
          rows={2}
          className={inputClasses}
          placeholder="Descrição que aparece no Google"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <ImageUploadField
          label="Imagem de capa (opcional)"
          value={coverImageUrl}
          onChange={setCoverImageUrl}
        />
        <div>
          <label className={labelClasses}>Link do vídeo no YouTube (opcional)</label>
          <input
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            className={inputClasses}
            placeholder="https://youtube.com/watch?v=..."
          />
          <p className="mt-1.5 text-xs text-primary-900/50">
            Se preenchido, o vídeo aparece no topo do artigo no lugar da imagem de capa.
          </p>
        </div>
      </div>

      <details className="rounded-xl border border-primary-950/8 bg-white p-4">
        <summary className="cursor-pointer text-sm font-medium text-primary-900/70">
          Avançado: editar o endereço (slug) do artigo
        </summary>
        <div className="mt-3">
          <input
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className={inputClasses}
            placeholder="gerado automaticamente a partir do título se deixado em branco"
          />
          <p className="mt-2 text-xs text-primary-900/50">
            eccoprime.com.br/blog/{slug || "seu-slug-aqui"}
          </p>
        </div>
      </details>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-full bg-primary-800 px-6 py-3 text-sm font-medium text-cream-50 transition-colors hover:bg-primary-900 disabled:opacity-60"
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
          {mode === "create" ? "Publicar artigo" : "Salvar alterações"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin")}
          className="rounded-full border border-primary-950/12 px-6 py-3 text-sm font-medium text-primary-900/70 hover:bg-primary-950/5"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
