"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/animations/Reveal";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { VIDEOS, type VideoItem } from "@/lib/content";

export default function Videos() {
  const [active, setActive] = useState<VideoItem>(VIDEOS[0]);

  return (
    <section className="bg-cream-50 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Vídeos institucionais"
          title="Veja a Eccoprime de perto"
          description="Conheça nosso campus, nossa metodologia e as famílias que já vivem essa experiência."
        />

        <Reveal delay={0.1} className="mt-16">
          <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
            {active.videoSrc ? (
              <div className="aspect-video w-full overflow-hidden rounded-3xl bg-primary-950">
                <video
                  key={active.id}
                  className="h-full w-full object-cover"
                  src={active.videoSrc}
                  autoPlay
                  muted
                  loop
                  controls
                  playsInline
                  preload="auto"
                >
                  {active.title}
                </video>
              </div>
            ) : active.youtubeId ? (
              <div className="aspect-video w-full overflow-hidden rounded-3xl">
                <iframe
                  key={active.id}
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${active.youtubeId}?autoplay=1&mute=1&loop=1&playlist=${active.youtubeId}&cc_load_policy=0&iv_load_policy=3&rel=0&modestbranding=1&playsinline=1`}
                  title={active.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div
                className="relative block aspect-video w-full overflow-hidden rounded-3xl"
                aria-label={active.title}
              >
                <ImagePlaceholder icon={Play} label={active.title} tone="primary" className="h-full w-full" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/90 text-primary-900 shadow-xl">
                    <Play className="ml-1 h-8 w-8" fill="currentColor" />
                  </span>
                </span>
              </div>
            )}

            <div className="flex flex-col gap-3">
              {VIDEOS.map((video) => (
                <button
                  key={video.id}
                  onClick={() => setActive(video)}
                  className={`flex items-center gap-4 rounded-2xl border p-4 text-left transition-colors ${
                    active.id === video.id
                      ? "border-primary-700 bg-primary-50"
                      : "border-primary-950/8 bg-white hover:border-primary-950/20"
                  }`}
                >
                  <span className="flex h-14 w-20 shrink-0 items-center justify-center rounded-lg bg-primary-900 text-cream-50">
                    <Play className="h-4 w-4" fill="currentColor" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-primary-950">
                      {video.title}
                    </span>
                    <span className="mt-0.5 block text-xs text-primary-900/60">
                      {video.description}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
