import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import AboutTeaser from "@/components/home/AboutTeaser";
import Differentials from "@/components/home/Differentials";
import Comparison from "@/components/home/Comparison";
import Stats from "@/components/home/Stats";
import LeadSection from "@/components/home/LeadSection";
import Methodology from "@/components/home/Methodology";
import TeachingLevels from "@/components/home/TeachingLevels";
import CTABand from "@/components/home/CTABand";
import GalleryPreview from "@/components/home/GalleryPreview";
import Videos from "@/components/home/Videos";
import Testimonials from "@/components/home/Testimonials";
import JsonLd from "@/components/seo/JsonLd";
import { schoolSchema } from "@/lib/schema";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: `${SITE.fullName} | Escola Cristã Bilíngue em Camaragibe/PE`,
  description: SITE.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={schoolSchema()} />
      <Hero />
      <AboutTeaser />
      <Differentials />
      <Comparison />
      <Stats />
      <LeadSection
        id="fale-conosco"
        eyebrow="Matrículas abertas"
        title="Agende uma visita e conheça a Eccoprime de perto"
        description="Vagas limitadas por turma. Preencha o formulário e um consultor entrará em contato para agendar o melhor horário para sua família."
      />
      <Methodology />
      <TeachingLevels />
      <CTABand />
      <GalleryPreview />
      <Videos />
      <Testimonials />
      <LeadSection
        id="matricule-se"
        eyebrow="Dê o próximo passo"
        title="Sua família mais perto de fazer parte da Eccoprime"
        description="Fale com nossa equipe hoje mesmo e garanta a vaga do seu filho para o próximo ano letivo."
      />
    </>
  );
}
