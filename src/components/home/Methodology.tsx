import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/animations/Reveal";
import Button from "@/components/ui/Button";
import { METHODOLOGY_STEPS } from "@/lib/content";
import { ICON_MAP } from "@/lib/icon-map";

export default function Methodology() {
  return (
    <section id="metodologia" className="scroll-mt-24 bg-cream-50 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Metodologia"
          title="Como alcançamos nossos objetivos educacionais"
          description="Unimos métodos modernos de aprendizagem a modelos tradicionais validados — sempre seguindo a BNCC e indo além dela."
        />

        <div className="relative mt-20">
          <div
            className="absolute left-6 top-0 hidden h-full w-px bg-primary-950/10 lg:left-1/2 lg:block"
            aria-hidden
          />
          <div className="flex flex-col gap-12">
            {METHODOLOGY_STEPS.map((step, index) => {
              const Icon = ICON_MAP[step.icon];
              const isEven = index % 2 === 0;
              return (
                <Reveal key={step.step} direction={isEven ? "right" : "left"}>
                  <div
                    className={`relative flex flex-col gap-6 pl-16 lg:flex-row lg:items-center lg:pl-0 ${
                      isEven ? "" : "lg:flex-row-reverse"
                    }`}
                  >
                    <div className="lg:w-1/2">
                      <div
                        className={`rounded-2xl border border-primary-950/8 bg-white p-8 shadow-[0_20px_60px_-35px_rgba(20,35,26,0.3)] ${
                          isEven ? "lg:mr-10" : "lg:ml-10"
                        }`}
                      >
                        <span className="font-serif text-sm font-semibold text-gold-600">
                          Etapa {step.step}
                        </span>
                        <h3 className="mt-2 font-serif text-2xl font-medium text-primary-950">
                          {step.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-primary-900/65">
                          {step.description}
                        </p>
                      </div>
                    </div>

                    <div className="absolute left-6 top-8 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border-4 border-cream-50 bg-primary-800 text-cream-50 shadow-md lg:left-1/2 lg:top-1/2 lg:-translate-y-1/2">
                      {Icon && <Icon className="h-5 w-5" aria-hidden />}
                    </div>

                    <div className="hidden lg:block lg:w-1/2" />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal className="mt-16 flex justify-center">
          <Button href="/metodologia" variant="outline">
            Explore nossa metodologia completa
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
