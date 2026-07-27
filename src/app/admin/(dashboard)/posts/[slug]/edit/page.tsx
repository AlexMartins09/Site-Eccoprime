import { notFound } from "next/navigation";
import PostForm from "@/components/admin/PostForm";
import { getPostBySlug } from "@/lib/blog-store";

export const dynamic = "force-dynamic";

export default async function EditPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <div>
      <h1 className="font-serif text-2xl font-medium text-primary-950">Editar post</h1>
      <p className="mt-1 text-sm text-primary-900/60">{post.title}</p>
      <div className="mt-8 max-w-2xl">
        <PostForm mode="edit" initialPost={post} />
      </div>
    </div>
  );
}
