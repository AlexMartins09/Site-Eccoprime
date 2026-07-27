import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import LogoutButton from "@/components/admin/LogoutButton";

export const metadata: Metadata = {
  title: "Painel administrativo",
  robots: { index: false, follow: false },
};

export default function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-cream-100">
      <header className="border-b border-primary-950/8 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/admin" className="flex items-center gap-3">
            <Image src="/eccoprime-logo.png" alt="Eccoprime" width={207} height={61} className="h-8 w-auto" />
            <span className="text-sm font-semibold text-primary-900/60">Painel do Blog</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/blog"
              target="_blank"
              className="text-sm font-medium text-primary-900/60 hover:text-primary-950"
            >
              Ver blog público ↗
            </Link>
            <LogoutButton />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-6 py-10">{children}</main>
    </div>
  );
}
