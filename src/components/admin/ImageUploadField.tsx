"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Upload, Loader2, X } from "lucide-react";

const inputClasses =
  "w-full rounded-xl border border-primary-950/12 bg-white px-4 py-3 text-sm text-primary-950 placeholder:text-primary-950/40 focus:border-primary-600 focus:outline-none";
const labelClasses = "mb-1.5 block text-xs font-medium text-primary-900/70";

export default function ImageUploadField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      setError(data.error || "Não foi possível enviar a imagem.");
      setUploading(false);
      return;
    }

    onChange(data.url);
    setUploading(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div>
      <label className={labelClasses}>{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={inputClasses}
        placeholder="Cole uma URL ou envie um arquivo abaixo"
      />

      <div className="mt-2 flex items-center gap-3">
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="flex items-center gap-2 rounded-full border border-primary-950/12 px-4 py-2 text-xs font-medium text-primary-900/70 transition-colors hover:bg-primary-950/5 disabled:opacity-60"
        >
          {uploading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />
          ) : (
            <Upload className="h-3.5 w-3.5" aria-hidden />
          )}
          {uploading ? "Enviando..." : "Enviar do computador"}
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={onFileSelected}
          className="hidden"
        />

        {value && (
          <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-primary-950/12">
            <Image src={value} alt="Pré-visualização" fill className="object-cover" unoptimized />
            <button
              type="button"
              onClick={() => onChange("")}
              aria-label="Remover imagem"
              className="absolute right-0 top-0 flex h-4 w-4 items-center justify-center bg-primary-950/70 text-white"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        )}
      </div>

      {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
      <p className="mt-1.5 text-xs text-primary-900/50">JPG, PNG, WEBP ou GIF, até 5MB.</p>
    </div>
  );
}
