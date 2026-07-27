import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, GraduationCap } from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import Reveal from "@/components/animations/Reveal";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import LeadSection from "@/components/home/LeadSection";
import { TEACHING_LEVELS } from "@/lib/content";

export function generateStaticParams() {
  return TEACHING_LEVELS.map((level) => ({ slug: level.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const level = TEACHING_LEVELS.find((l) => l.slug === slug);
  if (!level) return {};

  return {
    title: level.metaTitle,
    description: level.metaDescription,
    alternates: { canonical: `/ensino/${level.slug}` },
  };
}

export default async function EnsinoLevelPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const level = TEACHING_LEVELS.find((l) => l.slug === slug);
  if (!level) notFound();

  const otherLevels = TEACHING_LEVELS.filter((l) => l.slug !== level.slug);

  return (
    <>
      <PageHero
        eyebrow={`Ensino · ${level.ageRange}`}
        title={level.name}
        description={level.shortDescription}
        breadcrumb={[
          { name: "Ensino", url: "/ensino" },
          { name: level.name, url: `/ensino/${level.slug}` },
        ]}
      />

      <section className="bg-cream-50 py-24 sm:py-32">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal direction="right">
            {level.image ? (
              <div className="relative mx-auto h-[320px] w-full max-w-sm overflow-hidden rounded-3xl bg-primary-100 shadow-[0_40px_100px_-40px_rgba(20,35,26,0.35)] sm:h-[380px]">
                <Image
                  src={level.image}
                  alt={level.name}
                  fill
                  sizes="(min-width: 1024px) 400px, 100vw"
                  className={
                    level.imageFit === "contain"
                      ? "object-contain object-bottom p-2"
                      : "object-cover"
                  }
                  priority
                />
              </div>
            ) : (
              <ImagePlaceholder
                icon={GraduationCap}
                label={level.name}
                tone="primary"
                className="mx-auto h-[320px] w-full max-w-sm rounded-3xl shadow-[0_40px_100px_-40px_rgba(20,35,26,0.35)] sm:h-[380px]"
              />
            )}
          </Reveal>

          <div>
            <Reveal>
              <h2 className="text-balance font-serif text-3xl font-medium leading-[1.15] text-primary-950 sm:text-4xl">
                {level.heroDescription}
              </h2>
            </Reveal>

            <ul className="mt-8 flex flex-col gap-4">
              {level.highlights.map((highlight, i) => (
                <Reveal key={highlight} delay={0.1 + i * 0.06}>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" aria-hidden />
                    <span className="text-base leading-relaxed text-primary-900/75">
                      {highlight}
                    </span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-primary-950 py-16">
        <Container>
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <h3 className="font-serif text-2xl font-medium text-cream-50">
              Conheça as outras etapas de ensino
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {otherLevels.map((other) => (
                <Link
                  key={other.slug}
                  href={`/ensino/${other.slug}`}
                  className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-cream-50 transition-colors hover:border-gold-500 hover:text-gold-400"
                >
                  {other.name}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <LeadSection
        id="matricula"
        eyebrow="Matrículas abertas"
        title={`Garanta a vaga do seu filho em ${level.name}`}
        description="Preencha o formulário e um consultor da Eccoprime entra em contato para agendar sua visita e apresentar os próximos passos da matrícula."
      />
    </>
  );
}
