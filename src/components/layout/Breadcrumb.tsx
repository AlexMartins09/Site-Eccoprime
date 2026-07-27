import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export type Crumb = { name: string; url: string };

export default function Breadcrumb({ items, light = false }: { items: Crumb[]; light?: boolean }) {
  const allItems: Crumb[] = [{ name: "Home", url: "/" }, ...items];

  return (
    <>
      <JsonLd data={breadcrumbSchema(allItems)} />
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm">
        {allItems.map((item, index) => {
          const isLast = index === allItems.length - 1;
          return (
            <span key={item.url} className="flex items-center gap-1.5">
              {index > 0 && (
                <ChevronRight
                  className={`h-3.5 w-3.5 ${light ? "text-cream-100/40" : "text-primary-900/30"}`}
                  aria-hidden
                />
              )}
              {isLast ? (
                <span className={light ? "text-cream-50" : "text-primary-950"} aria-current="page">
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.url}
                  className={
                    light
                      ? "flex items-center gap-1 text-cream-100/60 hover:text-cream-50"
                      : "flex items-center gap-1 text-primary-900/50 hover:text-primary-950"
                  }
                >
                  {index === 0 && <Home className="h-3.5 w-3.5" aria-hidden />}
                  {item.name}
                </Link>
              )}
            </span>
          );
        })}
      </nav>
    </>
  );
}
