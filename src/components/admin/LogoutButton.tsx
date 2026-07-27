"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export default function LogoutButton() {
  const router = useRouter();

  const onLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <button
      onClick={onLogout}
      className="flex items-center gap-2 rounded-full border border-primary-950/12 px-4 py-2 text-sm font-medium text-primary-900/70 transition-colors hover:border-primary-950/30 hover:text-primary-950"
    >
      <LogOut className="h-4 w-4" aria-hidden />
      Sair
    </button>
  );
}
