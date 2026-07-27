"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, Loader2 } from "lucide-react";

export default function DeletePostButton({ slug, title }: { slug: string; title: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const onDelete = async () => {
    if (!confirm(`Excluir o post "${title}"? Essa ação não pode ser desfeita.`)) return;
    setLoading(true);
    await fetch(`/api/admin/posts/${slug}`, { method: "DELETE" });
    router.refresh();
  };

  return (
    <button
      onClick={onDelete}
      disabled={loading}
      aria-label={`Excluir ${title}`}
      className="flex h-9 w-9 items-center justify-center rounded-full text-red-500 transition-colors hover:bg-red-50 disabled:opacity-50"
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
    </button>
  );
}
