import Container from "@/components/ui/Container";
import Reveal from "@/components/animations/Reveal";
import Button from "@/components/ui/Button";
import { CTA_AGENDAR_VISITA, whatsappHrefWithMessage } from "@/lib/constants";

export default function CTABand() {
  return (
    <section className="bg-gold-500 py-16">
      <Container className="flex flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <Reveal className="max-w-xl">
          <h2 className="font-serif text-3xl font-medium text-primary-950 sm:text-4xl">
            Vagas limitadas para o próximo ano letivo.
          </h2>
          <p className="mt-2 text-primary-950/75">
            Agende uma visita ou fale agora mesmo com um de nossos consultores no WhatsApp.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-3 sm:flex-row">
          <Button href={CTA_AGENDAR_VISITA} variant="primary" size="lg">
            Agendar Visita
          </Button>
          <Button href={whatsappHrefWithMessage()} variant="whatsapp" size="lg" target="_blank" rel="noopener noreferrer">
            Falar no WhatsApp
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
