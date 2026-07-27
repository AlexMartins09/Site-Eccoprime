import PostForm from "@/components/admin/PostForm";

export default function NewPostPage() {
  return (
    <div>
      <h1 className="font-serif text-2xl font-medium text-primary-950">Novo post</h1>
      <p className="mt-1 text-sm text-primary-900/60">Preencha os campos abaixo para publicar um novo artigo.</p>
      <div className="mt-8 max-w-2xl">
        <PostForm mode="create" />
      </div>
    </div>
  );
}
