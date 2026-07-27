"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Camera } from "lucide-react";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import Reveal from "@/components/animations/Reveal";
import type { GalleryItem } from "@/lib/content";

export default function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = () => setActiveIndex(null);
  const showNext = () =>
    setActiveIndex((i) => (i === null ? null : (i + 1) % items.length));
  const showPrev = () =>
    setActiveIndex((i) => (i === null ? null : (i - 1 + items.length) % items.length));

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex]);

  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((item, index) => (
          <Reveal key={item.id} delay={(index % 8) * 0.05}>
            <button
              onClick={() => setActiveIndex(index)}
              className="group relative block aspect-square w-full overflow-hidden rounded-2xl focus-visible:outline-2 focus-visible:outline-gold-500"
              aria-label={`Ampliar imagem: ${item.title}`}
            >
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 1024px) 280px, 45vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <ImagePlaceholder icon={Camera} label={item.title} tone={index % 2 === 0 ? "primary" : "gold"} className="h-full w-full transition-transform duration-500 group-hover:scale-105" />
              )}
              <span className="absolute inset-0 bg-primary-950/0 transition-colors group-hover:bg-primary-950/20" />
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {activeIndex !== null && (() => {
          const activeItem = items[activeIndex];
          return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-primary-950/95 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onClick={close}
          >
            <button
              onClick={close}
              aria-label="Fechar"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-cream-50 hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Imagem anterior"
              className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-cream-50 hover:bg-white/20 sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <motion.div
              key={activeIndex}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl"
            >
              {activeItem.image ? (
                <div className="relative aspect-video w-full overflow-hidden rounded-2xl">
                  <Image
                    src={activeItem.image}
                    alt={activeItem.title}
                    fill
                    sizes="(min-width: 1024px) 768px, 100vw"
                    className="object-contain"
                  />
                </div>
              ) : (
                <ImagePlaceholder
                  icon={Camera}
                  label={activeItem.title}
                  tone="gold"
                  className="aspect-video w-full rounded-2xl"
                />
              )}
              <p className="mt-4 text-center text-sm font-medium text-cream-100/80">
                {activeItem.title} · {activeItem.category}
              </p>
            </motion.div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Próxima imagem"
              className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-cream-50 hover:bg-white/20 sm:right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
          );
        })()}
      </AnimatePresence>
    </>
  );
}
