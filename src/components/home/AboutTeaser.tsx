import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/animations/Reveal";
import Button from "@/components/ui/Button";

export default function AboutTeaser() {
  return (
    <section id="missao" className="scroll-mt-24 bg-cream-50 py-24 sm:py-32">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        <Reveal direction="right">
          <div className="relative aspect-4/5 w-full overflow-hidden rounded-3xl shadow-[0_40px_100px_-40px_rgba(20,35,26,0.35)]">
            <Image
              src="/images/campus-1.jpg"
              alt="Campus Eccoprime"
              fill
              sizes="(min-width: 1024px) 500px, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-800/5 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-primary-700 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
              Nossa missão
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 text-balance font-serif text-4xl font-medium leading-[1.15] text-primary-950 sm:text-5xl">
              Educação de excelência que não abre mão dos princípios cristãos.
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 text-lg leading-relaxed text-primary-900/70">
              A Eccoprime é uma escola cristã e bilíngue, com uma proposta pedagógica no nível das
              melhores referências internacionais. Ajudamos as famílias a formar homens e mulheres
              para conhecer, crer e servir a Deus — mesmo nas carreiras mais exigentes.
            </p>
          </Reveal>
          <Reveal delay={0.24}>
            <p className="mt-4 text-lg leading-relaxed text-primary-900/70">
              Entendemos que o conhecimento verdadeiro tem em Deus a sua fonte e o seu propósito.
              Por isso, unimos currículo internacional, tecnologia e cosmovisão bíblica em cada
              etapa da jornada escolar dos nossos alunos.
            </p>
          </Reveal>
          <Reveal delay={0.32}>
            <div className="mt-8">
              <Button href="/sobre" variant="outline">
                Conheça nossa história
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
