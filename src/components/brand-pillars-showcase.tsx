"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Compass, Cpu, Layers, ShieldCheck } from "lucide-react";
import type { BrandPillarIcon, BrandPillarSlide } from "@/config/site";

const iconMap: Record<BrandPillarIcon, typeof Compass> = {
  compass: Compass,
  cpu: Cpu,
  layers: Layers,
  shield: ShieldCheck,
};

const SWIPE_THRESHOLD = 48;

export function BrandPillarsShowcase({ slides }: { slides: BrandPillarSlide[] }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const reduced = useReducedMotion();

  if (!slides.length) return null;

  const total = slides.length;
  const current = slides[index];
  const CurrentIcon = iconMap[current.icon];

  const goTo = (nextIndex: number, dir?: 1 | -1) => {
    const normalized = (nextIndex + total) % total;
    if (normalized === index) return;
    setDirection(dir ?? (normalized > index ? 1 : -1));
    setIndex(normalized);
  };

  const goPrev = () => goTo(index - 1, -1);
  const goNext = () => goTo(index + 1, 1);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    }
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button")) return;
    pointerStart.current = { x: event.clientX, y: event.clientY };
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerStart.current) return;
    const dx = event.clientX - pointerStart.current.x;
    const dy = event.clientY - pointerStart.current.y;
    pointerStart.current = null;
    if (Math.abs(dx) >= SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  return (
    <div
      className="pillars-showcase"
      role="region"
      aria-roledescription="carrossel"
      aria-label="Pilares da marca SL Contabilidade"
      onKeyDown={handleKeyDown}
    >
      <div
        className="pillars-stage"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          pointerStart.current = null;
        }}
      >
        {/* Stacked full-bleed photographic frames for flicker-free crossfade */}
        {slides.map((slide, slideIndex) => {
          const active = slideIndex === index;
          return (
            <motion.div
              key={slide.id}
              className="pillars-slide-media"
              aria-hidden={!active}
              initial={false}
              animate={{
                opacity: active ? 1 : 0,
                scale: reduced ? 1 : active ? 1 : 1.035,
              }}
              transition={{
                opacity: { duration: reduced ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] },
                scale: { duration: reduced ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] },
              }}
              style={{ zIndex: active ? 1 : 0 }}
            >
              <Image
                src={slide.image.src}
                alt={active ? slide.image.alt : ""}
                fill
                sizes="(max-width: 899px) 100vw, 1280px"
                priority={slideIndex === 0}
              />
            </motion.div>
          );
        })}

        <div className="pillars-scrim" aria-hidden="true" />

        <div className="pillars-top-meta">
          <span className="pillars-caption">{current.image.caption}</span>
        </div>

        <div className="pillars-overlay-bar">
          <div className="pillars-overlay-copy-wrap">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                className="pillars-overlay-copy"
                initial={reduced ? { opacity: 1 } : { opacity: 0, x: direction * 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduced ? { opacity: 1 } : { opacity: 0, x: direction * -14 }}
                transition={{ duration: reduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="pillars-kicker">
                  <span className="pillars-kicker-icon" aria-hidden="true">
                    <CurrentIcon size={16} />
                  </span>
                  <span>
                    {current.number} · Diferencial SL
                  </span>
                </div>
                <h3>{current.title}</h3>
                <p>{current.text}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="pillars-controls">
            <button type="button" aria-label="Pilar anterior" onClick={goPrev}>
              <ArrowLeft size={20} aria-hidden="true" />
            </button>
            <span className="pillars-counter" aria-live="polite" aria-atomic="true">
              {current.number} / 0{total}
            </span>
            <button type="button" aria-label="Próximo pilar" onClick={goNext}>
              <ArrowRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="pillars-nav" role="group" aria-label="Selecionar pilar da SL">
        {slides.map((slide, slideIndex) => {
          const active = slideIndex === index;
          const Icon = iconMap[slide.icon];
          return (
            <button
              key={slide.id}
              type="button"
              className={`pillars-nav-item ${active ? "is-active" : ""}`}
              aria-pressed={active}
              onClick={() => goTo(slideIndex)}
            >
              <span className="pillars-nav-head">
                <span className="pillars-nav-number">{slide.number}</span>
                <Icon size={16} className="pillars-nav-icon" aria-hidden="true" />
              </span>
              <span className="pillars-nav-title">{slide.title}</span>
              {active ? (
                <motion.span
                  layoutId={reduced ? undefined : "pillars-active-bar"}
                  className="pillars-nav-indicator"
                  aria-hidden="true"
                  transition={{ duration: reduced ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
                />
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
