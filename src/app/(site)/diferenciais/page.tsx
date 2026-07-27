import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import Reveal from "@/components/animations/Reveal";
import CTABand from "@/components/home/CTABand";
import Comparison from "@/components/home/Comparison";
import { DIFFERENTIALS } from "@/lib/content";
import { ICON_MAP } from "@/lib/icon-map";

export const metadata: Metadata = {
  title: "Diferenciais da Eccoprime | Escola Cristã, Bilíngue e Tecnológica",
  description:
    "Educação cristã, ensino bilíngue, programação, robótica, laboratórios e professores qualificados. Conheça os diferenciais que fazem da Eccoprime uma escola única.",
  alternates: { canonical: "/diferenciais" },
};

export default function DiferenciaisPage() {
  return (
    <>
      <PageHero
        eyebrow="Diferenciais"
        title="Tudo o que torna a Eccoprime uma escola única"
        description="Cada diferencial existe para formar seu filho academicamente, tecnologicamente e espiritualmente para os desafios do mundo real."
        breadcrumb={[{ name: "Diferenciais", url: "/diferenciais" }]}
      />

      <section className="bg-cream-50 py-24 sm:py-32">
        <Container>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DIFFERENTIALS.map((item, index) => {
              const Icon = ICON_MAP[item.icon];
              return (
                <Reveal key={item.title} delay={(index % 3) * 0.08}>
                  <div className="group h-full rounded-2xl border border-primary-950/8 bg-white p-8 shadow-[0_20px_60px_-35px_rgba(20,35,26,0.25)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_70px_-30px_rgba(20,35,26,0.35)]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-800/8 text-primary-700 transition-colors group-hover:bg-primary-800 group-hover:text-cream-50">
                      {Icon && <Icon className="h-6 w-6" aria-hidden />}
                    </div>
                    <h2 className="mt-5 font-serif text-xl font-medium text-primary-950">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-primary-900/65">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <Comparison />
      <CTABand />
    </>
  );
}
