import { ArrowRight, GraduationCap } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/animations/Reveal";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { TEACHING_LEVELS } from "@/lib/content";
import { cn } from "@/lib/utils";

export default function TeachingLevels() {
  return (
    <section className="bg-primary-950 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Ensino"
          title="Uma jornada pensada para cada fase"
          description="Da Educação Infantil ao Ensino Médio, cada etapa tem um propósito claro dentro da formação do seu filho."
          light
        />

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TEACHING_LEVELS.map((level, index) => (
            <Reveal key={level.slug} delay={index * 0.1}>
              <Link
                href={`/ensino/${level.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/8 bg-white/[0.03] transition-all duration-300 hover:-translate-y-2 hover:border-gold-500/40"
              >
                {level.image ? (
                  <div className="relative h-56 w-full overflow-hidden bg-primary-900">
                    <Image
                      src={level.image}
                      alt={level.name}
                      fill
                      sizes="(min-width: 1024px) 380px, 100vw"
                      className={cn(
                        "transition-transform duration-500 group-hover:scale-105",
                        level.imageFit === "contain"
                          ? "object-contain object-bottom p-2"
                          : "object-cover"
                      )}
                    />
                  </div>
                ) : (
                  <ImagePlaceholder
                    icon={GraduationCap}
                    label={level.name}
                    tone="gold"
                    className="h-56 w-full"
                  />
                )}
                <div className="flex flex-1 flex-col p-7">
                  <span className="text-xs font-semibold tracking-[0.15em] text-gold-400 uppercase">
                    {level.ageRange}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-cream-50">
                    {level.name}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-cream-100/65">
                    {level.shortDescription}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-gold-400">
                    Conhecer esta etapa
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
