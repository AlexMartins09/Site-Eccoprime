"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Lock, Loader2 } from "lucide-react";
import Image from "next/image";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (!res.ok) {
      setLoading(false);
      setError("Senha incorreta. Tente novamente.");
      return;
    }

    const from = searchParams.get("from") || "/admin";
    router.push(from);
    router.refresh();
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-primary-950 px-6">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-2xl">
        <div className="flex flex-col items-center gap-3 text-center">
          <Image src="/eccoprime-logo.png" alt="Eccoprime" width={207} height={61} className="h-10 w-auto" />
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-800/8 text-primary-700">
            <Lock className="h-5 w-5" aria-hidden />
          </div>
          <h1 className="font-serif text-xl font-medium text-primary-950">Painel administrativo</h1>
          <p className="text-sm text-primary-900/60">Digite a senha para gerenciar o blog.</p>
        </div>

        <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-4">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Senha"
            autoFocus
            className="w-full rounded-xl border border-primary-950/12 px-4 py-3 text-sm focus:border-primary-600 focus:outline-none"
          />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={loading || !password}
            className="flex items-center justify-center gap-2 rounded-xl bg-primary-800 px-4 py-3 text-sm font-medium text-cream-50 transition-colors hover:bg-primary-900 disabled:opacity-60"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
