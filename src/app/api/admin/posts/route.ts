import { NextResponse } from "next/server";
import { z } from "zod";
import { createPost } from "@/lib/blog-store";

const postSchema = z.object({
  title: z.string().trim().min(3, "Título muito curto"),
  excerpt: z.string().trim().min(10, "Resumo muito curto"),
  category: z.string().trim().min(1, "Selecione uma categoria"),
  date: z.string().trim().min(1, "Informe a data"),
  metaDescription: z.string().trim().min(10, "Meta description muito curta"),
  coverImageUrl: z.string().trim().optional(),
  videoUrl: z.string().trim().optional(),
  content: z.array(z.string().trim().min(1)).min(1, "Adicione ao menos um parágrafo"),
  slug: z.string().trim().optional(),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = postSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Dados inválidos." }, { status: 400 });
  }

  const post = createPost(parsed.data);
  return NextResponse.json({ post }, { status: 201 });
}
