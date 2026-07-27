import Container from "@/components/ui/Container";
import Reveal from "@/components/animations/Reveal";
import Counter from "@/components/animations/Counter";
import { STATS } from "@/lib/content";

export default function Stats() {
  return (
    <section className="relative overflow-hidden bg-primary-900 py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,_rgba(198,161,91,0.12),_transparent_45%)]" />
      <Container className="relative grid grid-cols-2 gap-8 lg:grid-cols-4">
        {STATS.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 0.1} className="text-center">
            <div className="font-serif text-4xl font-medium text-gold-400 sm:text-5xl">
              <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
            </div>
            <p className="mt-2 text-sm font-medium tracking-wide text-cream-100/70 sm:text-base">
              {stat.label}
            </p>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
