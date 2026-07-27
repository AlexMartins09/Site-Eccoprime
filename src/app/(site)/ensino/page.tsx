import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import TeachingLevels from "@/components/home/TeachingLevels";
import CTABand from "@/components/home/CTABand";

export const metadata: Metadata = {
  title: "Ensino: Educação Infantil, Fundamental e Médio | Eccoprime",
  description:
    "Conheça a jornada educacional da Eccoprime, da Educação Infantil ao Ensino Médio: currículo bilíngue internacional, tecnologia e formação cristã em cada etapa.",
  alternates: { canonical: "/ensino" },
};

export default function EnsinoPage() {
  return (
    <>
      <PageHero
        eyebrow="Ensino"
        title="Uma jornada educacional completa, do início ao Ensino Médio"
        description="Da Educação Infantil ao Ensino Médio, cada etapa tem currículo, metodologia e propósito pensados para a fase de desenvolvimento do seu filho."
        breadcrumb={[{ name: "Ensino", url: "/ensino" }]}
      />
      <TeachingLevels />
      <CTABand />
    </>
  );
}
