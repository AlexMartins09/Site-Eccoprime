import Container from "@/components/ui/Container";
import Breadcrumb, { type Crumb } from "@/components/layout/Breadcrumb";

export default function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  breadcrumb: Crumb[];
}) {
  return (
    <section className="relative overflow-hidden bg-primary-950 pb-20 pt-36 sm:pb-24 sm:pt-44">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(198,161,91,0.12),_transparent_55%)]" />
      <svg className="absolute inset-0 h-full w-full opacity-[0.06]" aria-hidden>
        <pattern id="page-hero-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#page-hero-grid)" />
      </svg>

      <Container className="relative">
        <Breadcrumb items={breadcrumb} light />
        <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-gold-400 uppercase backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
          {eyebrow}
        </span>
        <h1 className="mt-5 max-w-3xl text-balance font-serif text-4xl font-medium leading-[1.1] text-cream-50 sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream-100/75">
            {description}
          </p>
        )}
      </Container>
    </section>
  );
}
