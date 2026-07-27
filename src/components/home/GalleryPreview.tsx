import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/animations/Reveal";
import Button from "@/components/ui/Button";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import { GALLERY_ITEMS } from "@/lib/content";

export default function GalleryPreview() {
  return (
    <section className="bg-primary-950 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Galeria"
          title="Um campus feito para inspirar"
          description="25.000 m² de área verde, laboratórios, espaços de arte e esporte — conheça um pouco do nosso dia a dia."
          light
        />

        <div className="mt-16">
          <GalleryGrid items={GALLERY_ITEMS.slice(0, 8)} />
        </div>

        <Reveal delay={0.1} className="mt-12 flex justify-center">
          <Button href="/galeria" variant="outline" className="border-white/25 text-cream-50 hover:bg-white hover:text-primary-950 hover:border-white">
            Ver galeria completa
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
