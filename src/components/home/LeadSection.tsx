import Container from "@/components/ui/Container";
import Reveal from "@/components/animations/Reveal";
import LeadForm from "@/components/forms/LeadForm";
import { ShieldCheck, Sparkles, Users } from "lucide-react";

const POINTS = [
  { icon: ShieldCheck, text: "Ambiente seguro e valores cristãos em cada etapa" },
  { icon: Sparkles, text: "Currículo bilíngue internacional e tecnologia de ponta" },
  { icon: Users, text: "Mais de 500 famílias já confiam na Eccoprime" },
];

export default function LeadSection({
  id,
  eyebrow = "Matrículas abertas",
  title = "Agende uma visita e conheça a Eccoprime de perto",
  description = "Vagas limitadas por turma. Preencha o formulário e um consultor entrará em contato para agendar o melhor horário para sua família.",
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  return (
    <section id={id} className="scroll-mt-24 bg-cream-100 py-24 sm:py-32">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-800/5 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-primary-700 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
              {eyebrow}
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 text-balance font-serif text-4xl font-medium leading-[1.15] text-primary-950 sm:text-5xl">
              {title}
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-primary-900/70">
              {description}
            </p>
          </Reveal>

          <ul className="mt-8 flex flex-col gap-4">
            {POINTS.map((point, i) => (
              <Reveal key={point.text} delay={0.2 + i * 0.08}>
                <li className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-800/8 text-primary-700">
                    <point.icon className="h-4 w-4" aria-hidden />
                  </span>
                  <span className="text-sm font-medium text-primary-900/80">{point.text}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal direction="left">
          <LeadForm id={id ? `${id}-form` : undefined} compact={false} />
        </Reveal>
      </Container>
    </section>
  );
}
