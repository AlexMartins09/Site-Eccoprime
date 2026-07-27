import { Check, X } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/animations/Reveal";
import { COMPARISON_ROWS } from "@/lib/content";

export default function Comparison() {
  return (
    <section className="bg-cream-50 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Por que escolher a Eccoprime"
          title="A diferença fica clara lado a lado"
          description="Comparamos o que realmente importa na hora de escolher a escola dos seus filhos."
        />

        <Reveal delay={0.1} className="mt-16">
          <div className="overflow-hidden rounded-3xl border border-primary-950/8 shadow-[0_30px_80px_-40px_rgba(20,35,26,0.25)]">
            <div className="grid grid-cols-1 sm:grid-cols-[1.1fr_1fr_1fr]">
              <div className="hidden bg-cream-100 px-6 py-5 text-sm font-semibold tracking-wide text-primary-900/50 uppercase sm:block">
                Critério
              </div>
              <div className="hidden bg-cream-100 px-6 py-5 text-center text-sm font-semibold tracking-wide text-primary-900/50 uppercase sm:block">
                Outras escolas
              </div>
              <div className="hidden bg-primary-900 px-6 py-5 text-center text-sm font-semibold tracking-wide text-gold-400 uppercase sm:block">
                Eccoprime
              </div>
            </div>

            {COMPARISON_ROWS.map((row, index) => (
              <div
                key={row.topic}
                className="grid grid-cols-1 border-t border-primary-950/8 sm:grid-cols-[1.1fr_1fr_1fr]"
              >
                <div className="bg-cream-100/60 px-6 py-6 font-serif text-lg font-medium text-primary-950 sm:bg-cream-50">
                  {row.topic}
                </div>
                <div className="flex items-start gap-3 px-6 py-6 text-sm text-primary-900/60 sm:items-center sm:justify-center sm:text-center">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-red-400 sm:hidden" aria-hidden />
                  <span>{row.others}</span>
                </div>
                <div
                  className={`flex items-start gap-3 px-6 py-6 text-sm font-medium text-primary-950 sm:items-center sm:justify-center sm:text-center ${
                    index % 2 === 0 ? "bg-primary-50/70" : "bg-primary-50/40"
                  }`}
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary-600 sm:hidden" aria-hidden />
                  <span>{row.eccoprime}</span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
