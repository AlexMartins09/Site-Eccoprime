import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Methodology from "@/components/home/Methodology";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/animations/Reveal";
import LeadSection from "@/components/home/LeadSection";

export const metadata: Metadata = {
  title: "Metodologia de Ensino Bilíngue e Cristã | Eccoprime",
  description:
    "Conheça a metodologia da Eccoprime: alfabetização bilíngue com a Abeka, ensino em espiral, smart memorization e projetos extracurriculares conectados ao futuro.",
  alternates: { canonical: "/metodologia" },
};

export default function MetodologiaPage() {
  return (
    <>
      <PageHero
        eyebrow="Metodologia"
        title="Como alcançamos nossos objetivos educacionais"
        description="Nosso currículo segue as diretrizes da BNCC e vai além, unindo métodos modernos de aprendizagem a modelos tradicionais validados no ensino de matemática, linguagens e ciências."
        breadcrumb={[{ name: "Metodologia", url: "/metodologia" }]}
      />

      <section className="bg-cream-50 py-24 sm:py-32">
        <Container>
          <SectionHeading
            eyebrow="Base pedagógica"
            title="Tradição validada + inovação pedagógica"
            description="Nossos alunos estão imersos em um ambiente de aprendizado e experimentação, aliando métodos modernos a modelos tradicionais comprovados."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-primary-950/8 bg-white p-8 shadow-[0_20px_60px_-35px_rgba(20,35,26,0.3)]">
                <h3 className="font-serif text-xl font-medium text-primary-950">
                  Parceria com a Abeka
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-primary-900/65">
                  Um dos currículos bilíngues mais respeitados do mundo, trazendo o melhor da
                  educação norte-americana para dentro da sala de aula.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <div className="h-full rounded-2xl border border-primary-950/8 bg-white p-8 shadow-[0_20px_60px_-35px_rgba(20,35,26,0.3)]">
                <h3 className="font-serif text-xl font-medium text-primary-950">Método fônico</h3>
                <p className="mt-3 text-sm leading-relaxed text-primary-900/65">
                  Alfabetização baseada na consciência fonológica, validada cientificamente para
                  uma leitura fluente e uma escrita segura.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="h-full rounded-2xl border border-primary-950/8 bg-white p-8 shadow-[0_20px_60px_-35px_rgba(20,35,26,0.3)]">
                <h3 className="font-serif text-xl font-medium text-primary-950">
                  Ensino em espiral
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-primary-900/65">
                  Os conteúdos são revisitados ano após ano em níveis crescentes de complexidade,
                  consolidando o aprendizado de forma duradoura.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="h-full rounded-2xl border border-primary-950/8 bg-white p-8 shadow-[0_20px_60px_-35px_rgba(20,35,26,0.3)]">
                <h3 className="font-serif text-xl font-medium text-primary-950">
                  Smart memorization
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-primary-900/65">
                  Técnicas ativas de memorização que transformam informação em conhecimento
                  aplicável para a vida.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <Methodology />

      <LeadSection
        id="agendar-metodologia"
        eyebrow="Quer ver de perto?"
        title="Conheça nossa metodologia em uma visita"
        description="Agende uma visita e veja como unimos ciência da aprendizagem, tecnologia e cosmovisão cristã em cada sala de aula."
      />
    </>
  );
}
