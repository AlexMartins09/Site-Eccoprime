import { cn } from "@/lib/utils";
import Reveal from "@/components/animations/Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
  as: Tag = "h2",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  light?: boolean;
  as?: React.ElementType;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {eyebrow && (
        <Reveal>
          <span
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-[0.18em] uppercase",
              light
                ? "bg-white/10 text-gold-400"
                : "bg-primary-800/5 text-primary-700"
            )}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.08}>
        <Tag
          className={cn(
            "font-serif text-balance text-4xl leading-[1.1] font-medium tracking-tight sm:text-5xl",
            light ? "text-cream-50" : "text-primary-950"
          )}
        >
          {title}
        </Tag>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p
            className={cn(
              "max-w-2xl text-lg leading-relaxed",
              light ? "text-cream-100/80" : "text-primary-900/70",
              align === "center" && "mx-auto"
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
