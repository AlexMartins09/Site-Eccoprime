import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import Reveal from "@/components/animations/Reveal";
import LeadForm from "@/components/forms/LeadForm";
import Button from "@/components/ui/Button";
import { SITE, whatsappHrefWithMessage } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contato e Agendamento de Visita | Eccoprime",
  description:
    "Fale com a Eccoprime, agende uma visita ao nosso campus em Camaragibe/PE ou solicite informações sobre matrículas. Atendimento por telefone, e-mail e WhatsApp.",
  alternates: { canonical: "/contato" },
};

const INFO_CARDS = [
  {
    icon: MapPin,
    title: "Endereço",
    lines: [SITE.address.street, `${SITE.address.district} - ${SITE.address.city}/${SITE.address.state}`],
  },
  {
    icon: Phone,
    title: "Telefone / WhatsApp",
    lines: [SITE.phone, SITE.whatsapp],
  },
  {
    icon: Mail,
    title: "E-mail",
    lines: [SITE.email],
  },
  {
    icon: Clock,
    title: "Atendimento",
    lines: ["Segunda a sexta", "7h30 às 17h30"],
  },
];

export default function ContatoPage() {
  return (
    <>
      <PageHero
        eyebrow="Contato"
        title="Vamos conversar sobre o futuro do seu filho"
        description="Agende uma visita, tire suas dúvidas ou solicite informações sobre matrículas. Nossa equipe está pronta para te atender."
        breadcrumb={[{ name: "Contato", url: "/contato" }]}
      />

      <section className="bg-cream-50 py-24 sm:py-32">
        <Container>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INFO_CARDS.map((card, index) => (
              <Reveal key={card.title} delay={index * 0.08}>
                <div className="h-full rounded-2xl border border-primary-950/8 bg-white p-7 text-center shadow-[0_20px_60px_-35px_rgba(20,35,26,0.25)]">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary-800/8 text-primary-700">
                    <card.icon className="h-6 w-6" aria-hidden />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-medium text-primary-950">
                    {card.title}
                  </h3>
                  <div className="mt-2 text-sm leading-relaxed text-primary-900/65">
                    {card.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
            <Reveal direction="right">
              <div className="flex h-full flex-col gap-6">
                <div className="aspect-4/3 w-full overflow-hidden rounded-3xl border border-primary-950/8 shadow-[0_30px_80px_-40px_rgba(20,35,26,0.3)] lg:aspect-auto lg:flex-1">
                  <iframe
                    title="Localização da Eccoprime"
                    src={SITE.mapEmbedUrl}
                    className="h-full min-h-72 w-full"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <Button
                  href={whatsappHrefWithMessage()}
                  variant="whatsapp"
                  size="lg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                >
                  Falar agora no WhatsApp
                </Button>
              </div>
            </Reveal>

            <Reveal direction="left">
              <LeadForm
                id="agendar-visita"
                title="Agende sua visita"
                description="Preencha seus dados e escolha o melhor horário — um consultor confirma sua visita em poucas horas."
              />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
