import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/animations/Reveal";
import { DIFFERENTIALS } from "@/lib/content";
import { ICON_MAP } from "@/lib/icon-map";

export default function Differentials() {
  return (
    <section className="bg-primary-950 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Diferenciais"
          title="Uma formação completa, do caráter à tecnologia"
          description="Cada diferencial da Eccoprime existe para preparar seu filho academicamente, tecnologicamente e espiritualmente para os desafios do mundo real."
          light
        />

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DIFFERENTIALS.map((item, index) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <Reveal key={item.title} delay={index * 0.06}>
                <div className="group h-full rounded-2xl border border-white/8 bg-white/[0.03] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-500/40 hover:bg-white/[0.06]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-500/15 text-gold-400 transition-colors group-hover:bg-gold-500 group-hover:text-primary-950">
                    {Icon && <Icon className="h-6 w-6" aria-hidden />}
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-medium text-cream-50">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream-100/65">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
