"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { NAV_LINKS, CTA_AGENDAR_VISITA, SITE } from "@/lib/constants";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  const isHome = pathname === "/";
  const solid = scrolled || mobileOpen || !isHome;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        solid
          ? "bg-cream-50/95 shadow-[0_1px_0_rgba(20,35,26,0.06),0_12px_30px_-18px_rgba(20,35,26,0.25)] backdrop-blur-sm"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link
          href="/"
          className="relative z-10 flex items-center gap-2"
          aria-label={`${SITE.name} - Página inicial`}
        >
          <Image
            src="/eccoprime-logo.png"
            alt={SITE.fullName}
            width={207}
            height={61}
            priority
            className={cn(
              "h-10 w-auto transition-all duration-300 sm:h-11",
              !solid && "drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
            )}
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <div
              key={link.href}
              className="relative"
              onMouseEnter={() => link.children && setOpenDropdown(link.href)}
              onMouseLeave={() => link.children && setOpenDropdown(null)}
              onFocus={() => link.children && setOpenDropdown(link.href)}
              onBlur={(e) => {
                if (link.children && !e.currentTarget.contains(e.relatedTarget as Node)) {
                  setOpenDropdown(null);
                }
              }}
            >
              <Link
                href={link.href}
                className={cn(
                  "flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  solid
                    ? "text-primary-950 hover:bg-primary-950/5"
                    : "text-cream-50 hover:bg-white/10"
                )}
              >
                {link.label}
                {link.children && <ChevronDown className="h-3.5 w-3.5" aria-hidden />}
              </Link>

              {link.children && (
                <AnimatePresence>
                  {openDropdown === link.href && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-1/2 top-full w-80 -translate-x-1/2 pt-3"
                    >
                      <div className="overflow-hidden rounded-2xl border border-primary-950/8 bg-white p-2 shadow-[0_24px_60px_-20px_rgba(20,35,26,0.35)]">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block rounded-xl px-4 py-3 transition-colors hover:bg-primary-50"
                          >
                            <span className="block text-sm font-semibold text-primary-950">
                              {child.label}
                            </span>
                            {child.description && (
                              <span className="mt-0.5 block text-xs text-primary-900/60">
                                {child.description}
                              </span>
                            )}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button href={CTA_AGENDAR_VISITA} variant="gold" size="md">
            Agendar Visita
          </Button>
        </div>

        <button
          className={cn(
            "relative z-10 flex h-10 w-10 items-center justify-center rounded-full lg:hidden",
            solid ? "text-primary-950" : "text-cream-50"
          )}
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-primary-950/8 bg-cream-50 lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-6 py-6" aria-label="Navegação mobile">
              {NAV_LINKS.map((link) => (
                <div key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-4 py-3 text-base font-medium text-primary-950 hover:bg-primary-50"
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <div className="ml-4 flex flex-col gap-0.5 border-l border-primary-950/10 pl-4">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setMobileOpen(false)}
                          className="rounded-lg px-3 py-2 text-sm text-primary-900/70 hover:bg-primary-50 hover:text-primary-950"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Button
                href={CTA_AGENDAR_VISITA}
                variant="gold"
                size="lg"
                className="mt-4 w-full"
                onClick={() => setMobileOpen(false)}
              >
                Agendar Visita
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
