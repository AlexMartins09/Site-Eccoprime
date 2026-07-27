"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { CTA_AGENDAR_VISITA, HERO_VIDEO_SRC, HERO_YOUTUBE_ID } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="relative flex h-[100svh] min-h-[640px] w-full items-center overflow-hidden bg-primary-950">
      <div className="absolute inset-0">
        {HERO_VIDEO_SRC ? (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src={HERO_VIDEO_SRC}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden
          />
        ) : HERO_YOUTUBE_ID ? (
          <iframe
            className="pointer-events-none absolute left-1/2 top-1/2 h-[56.25vw] min-h-full w-[177.77vh] min-w-full -translate-x-1/2 -translate-y-1/2"
            src={`https://www.youtube.com/embed/${HERO_YOUTUBE_ID}?autoplay=1&mute=1&loop=1&playlist=${HERO_YOUTUBE_ID}&controls=0&showinfo=0&modestbranding=1&playsinline=1&cc_load_policy=0&cc_lang_pref=&iv_load_policy=3&disablekb=1&fs=0&rel=0&hl=pt&vq=hd1080`}
            title="Vídeo institucional Eccoprime"
            allow="autoplay; encrypted-media"
            loading="eager"
          />
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-primary-700 via-primary-900 to-primary-950">
            <svg className="absolute inset-0 h-full w-full opacity-[0.07]" aria-hidden>
              <pattern id="hero-grid" width="46" height="46" patternUnits="userSpaceOnUse">
                <path d="M 46 0 L 0 0 0 46" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#hero-grid)" />
            </svg>
            <motion.div
              className="absolute -left-32 -top-32 h-[32rem] w-[32rem] rounded-full bg-gold-500/10 blur-3xl"
              animate={{ y: [0, 30, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute -bottom-40 -right-20 h-[36rem] w-[36rem] rounded-full bg-primary-400/10 blur-3xl"
              animate={{ y: [0, -30, 0] }}
              transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        )}
        {/* Camada escura para legibilidade do texto sobre o vídeo/imagem */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary-950/70 via-primary-950/55 to-primary-950/85" />
      </div>

      <Container className="relative z-10">
        <div className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-gold-400 uppercase backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
            Escola Cristã · Bilíngue · Internacional
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-balance font-serif text-5xl font-medium leading-[1.05] text-cream-50 sm:text-6xl lg:text-7xl"
          >
            Formando líderes para transformar o mundo.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-cream-100/80"
          >
            Educação cristã, bilíngue e de excelência para a Educação Infantil, Fundamental e
            Médio — em um campus preparado para formar caráter, conhecimento e propósito.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Button href={CTA_AGENDAR_VISITA} variant="gold" size="lg">
              Quero Agendar uma Visita
            </Button>
            <Button href="/sobre" variant="outline" size="lg" className="border-white/30 text-cream-50 hover:bg-white hover:text-primary-950 hover:border-white">
              Conheça a Eccoprime
            </Button>
          </motion.div>
        </div>
      </Container>

      <motion.a
        href="#missao"
        aria-label="Rolar para o conteúdo"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1, duration: 0.6 }, y: { duration: 1.8, repeat: Infinity } }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-cream-100/70"
      >
        <span className="text-[11px] font-medium tracking-[0.2em] uppercase">Role a página</span>
        <ChevronDown className="h-5 w-5" />
      </motion.a>
    </section>
  );
}
