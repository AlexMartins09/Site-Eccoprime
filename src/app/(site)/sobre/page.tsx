import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/animations/Reveal";
import Stats from "@/components/home/Stats";
import CTABand from "@/components/home/CTABand";
import { KNOWLEDGE_PILLARS, CAMPUS_FEATURES } from "@/lib/content";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Sobre a Eccoprime | Escola Cristã e Bilíngue em Camaragibe/PE",
  description:
    "Conheça a história, a missão e os valores da Eccoprime: uma escola cristã, bilíngue e internacional dedicada a formar líderes de caráter e excelência acadêmica.",
  alternates: { canonical: "/sobre" },
};

export default function SobrePage() {
  return (
    <>
      <PageHero
        eyebrow="Sobre a Eccoprime"
        title="Uma escola pensada para formar líderes com propósito"
        description="Unimos excelência acadêmica internacional a uma cosmovisão cristã sólida, ajudando famílias a formar homens e mulheres para conhecer, crer e servir a Deus."
        breadcrumb={[{ name: "Sobre", url: "/sobre" }]}
      />

      <section className="bg-cream-50 py-24 sm:py-32">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-primary-800/5 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-primary-700 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
                Nossa missão
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-5 text-balance font-serif text-4xl font-medium leading-[1.15] text-primary-950 sm:text-5xl">
                O que &ldquo;conhecimento de verdade&rdquo; deve significar numa escola?
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 text-lg leading-relaxed text-primary-900/70">
                A Eccoprime é uma escola cristã e bilíngue com uma educação no nível das melhores
                escolas internacionais — sem abrir mão dos princípios bíblicos e dos valores que as
                famílias ensinam em casa. Entendemos que o conhecimento sério e verdadeiro não pode
                ignorar o Criador de todas as coisas: pelo contrário, tem nEle a sua fonte e o seu fim.
              </p>
            </Reveal>
          </div>
          <Reveal direction="left">
            <div className="relative aspect-4/5 w-full overflow-hidden rounded-3xl shadow-[0_40px_100px_-40px_rgba(20,35,26,0.35)]">
              <Image
                src="/images/community-1.jpg"
                alt="Comunidade Eccoprime"
                fill
                sizes="(min-width: 1024px) 500px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-primary-950 py-24 sm:py-32">
        <Container>
          <SectionHeading
            eyebrow="Nossa cosmovisão"
            title="Três exemplos de como ensinamos além do currículo"
            light
          />
          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {KNOWLEDGE_PILLARS.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 0.1}>
                <div className="h-full rounded-2xl border border-white/8 bg-white/[0.03] p-8">
                  <h3 className="font-serif text-2xl font-medium text-cream-50">{pillar.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream-100/65">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-cream-50 py-24 sm:py-32">
        <Container className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal direction="right" className="order-2 lg:order-1">
            <div className="relative aspect-4/5 w-full overflow-hidden rounded-3xl shadow-[0_40px_100px_-40px_rgba(20,35,26,0.35)]">
              <Image
                src="/images/campus-1.jpg"
                alt="Campus Eccoprime — 25.000 m²"
                fill
                sizes="(min-width: 1024px) 500px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div className="order-1 lg:order-2">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-primary-800/5 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-primary-700 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
                Um espaço incrível
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-5 text-balance font-serif text-4xl font-medium leading-[1.15] text-primary-950 sm:text-5xl">
                Um lugar onde o seu filho vai gostar de estar
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 text-lg leading-relaxed text-primary-900/70">
                A Eccoprime foi pensada, projetada e construída para ser um espaço de novas
                experiências, desenvolvimento e muito aprendizado, em meio a uma vasta área verde.
              </p>
            </Reveal>
            <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {CAMPUS_FEATURES.map((feature, i) => (
                <Reveal key={feature} delay={0.2 + i * 0.05}>
                  <li className="flex items-start gap-2.5 text-sm font-medium text-primary-900/80">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" aria-hidden />
                    {feature}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <Stats />

      <section className="bg-cream-100 py-24 sm:py-32">
        <Container className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-800/5 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-primary-700 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
              Excelência nos resultados
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 text-balance font-serif text-3xl font-medium leading-[1.2] text-primary-950 sm:text-4xl">
              Um aluno Eccoprime conquistou o 1º lugar no ENEM em Camaragibe e o 45º lugar em
              todo o estado de Pernambuco.
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 text-lg leading-relaxed text-primary-900/70">
              Esse resultado é fruto de uma formação que une excelência acadêmica, domínio
              bilíngue e disciplina construída desde os primeiros anos na {SITE.name}. Mais do que
              uma nota, é a prova de que nossa proposta pedagógica prepara os alunos para os
              desafios mais exigentes — dentro e fora da sala de aula.
            </p>
          </Reveal>
        </Container>
      </section>

      <CTABand />
    </>
  );
}
