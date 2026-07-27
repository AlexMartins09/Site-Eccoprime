import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import CTABand from "@/components/home/CTABand";
import { GALLERY_ITEMS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Galeria de Fotos | Conheça o Campus da Eccoprime",
  description:
    "Veja fotos do campus da Eccoprime: laboratórios, áreas verdes, salas de aula bilíngues, espaços de arte e esporte em Camaragibe/PE.",
  alternates: { canonical: "/galeria" },
};

export default function GaleriaPage() {
  return (
    <>
      <PageHero
        eyebrow="Galeria"
        title="Um campus feito para inspirar aprendizado"
        description="25.000 m² de área verde, laboratórios, espaços de arte e esporte. Conheça um pouco do nosso dia a dia."
        breadcrumb={[{ name: "Galeria", url: "/galeria" }]}
      />
      <section className="bg-cream-50 py-24 sm:py-32">
        <Container>
          <GalleryGrid items={GALLERY_ITEMS} />
        </Container>
      </section>
      <CTABand />
    </>
  );
}
