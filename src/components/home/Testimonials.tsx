"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/lib/content";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = (dir: number) => {
    setDirection(dir);
    setIndex((i) => (i + dir + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const testimonial = TESTIMONIALS[index];

  return (
    <section className="bg-primary-950 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Depoimentos"
          title="Famílias que confiam na Eccoprime"
          light
        />

        <div className="relative mx-auto mt-16 max-w-3xl">
          <Quote className="mx-auto h-10 w-10 text-gold-500/40" aria-hidden />

          <div className="relative mt-6 text-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={index}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 40 : -40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -40 : 40 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <p className="text-balance font-serif text-2xl leading-relaxed text-cream-50 sm:text-3xl">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <p className="mt-6 text-sm font-semibold text-gold-400">{testimonial.name}</p>
                <p className="text-xs text-cream-100/60">{testimonial.role}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={() => go(-1)}
              aria-label="Depoimento anterior"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-cream-50 transition-colors hover:border-gold-500 hover:text-gold-400"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.name}
                  onClick={() => {
                    setDirection(i > index ? 1 : -1);
                    setIndex(i);
                  }}
                  aria-label={`Ver depoimento de ${t.name}`}
                  className={`h-2 w-2 rounded-full transition-all ${
                    i === index ? "w-6 bg-gold-500" : "bg-white/20"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => go(1)}
              aria-label="Próximo depoimento"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-cream-50 transition-colors hover:border-gold-500 hover:text-gold-400"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
