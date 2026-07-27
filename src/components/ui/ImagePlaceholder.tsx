import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import { ImageIcon } from "lucide-react";

/**
 * Substituto visual para fotografias reais (ainda não fornecidas pela escola).
 * Cada uso deve ser trocado por next/image apontando para o arquivo definitivo.
 */
export default function ImagePlaceholder({
  icon: Icon = ImageIcon,
  label,
  tone = "primary",
  className,
}: {
  icon?: LucideIcon;
  label?: string;
  tone?: "primary" | "gold" | "cream";
  className?: string;
}) {
  const tones = {
    primary: "from-primary-800 via-primary-700 to-primary-900 text-cream-50/90",
    gold: "from-gold-600 via-gold-500 to-primary-800 text-cream-50/90",
    cream: "from-cream-200 via-cream-100 to-primary-100 text-primary-800/70",
  };

  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-gradient-to-br",
        tones[tone],
        className
      )}
    >
      <svg className="absolute inset-0 h-full w-full opacity-[0.08]" aria-hidden>
        <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M 28 0 L 0 0 0 28" fill="none" stroke="currentColor" strokeWidth="1" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      <div className="relative flex flex-col items-center gap-2 px-4 text-center">
        <Icon className="h-8 w-8 opacity-70" aria-hidden />
        {label && <span className="text-xs font-medium tracking-wide opacity-70">{label}</span>}
      </div>
    </div>
  );
}
