"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { BrandPillarSlide } from "@/config/site";
import { SectionLabel } from "@/components/shared";

const SWIPE_THRESHOLD = 48;
const AUTOPLAY_MS = 5500;

export function BrandPillarsShowcase({ slides }: { slides: BrandPillarSlide[] }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [paused, setPaused] = useState(false);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const reduced = useReducedMotion();

  const total = slides.length;

  useEffect(() => {
    if (total <= 1 || reduced || paused) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      setDirection(1);
      setIndex(prev => (prev + 1) % total);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [total, reduced, paused, index]);

  if (!total) return null;

  const current = slides[index];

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
      className="about-showcase"
      role="region"
      aria-roledescription="carrossel"
      aria-label="02 / A SL — Pilares da marca"
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => {
        pointerStart.current = null;
      }}
    >
      {/* Full-bleed background photos */}
      {slides.map((slide, slideIndex) => {
        const active = slideIndex === index;
        return (
          <motion.div
            key={slide.id}
            className="about-bg-slide"
            aria-hidden={!active}
            initial={false}
            animate={{
              opacity: active ? 1 : 0,
              scale: reduced ? 1 : active ? 1 : 1.03,
            }}
            transition={{
              opacity: { duration: reduced ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: reduced ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] },
            }}
            style={{ zIndex: active ? 1 : 0 }}
          >
            <Image
              src={slide.image.src}
              alt={active ? slide.image.alt : ""}
              fill
              sizes="100vw"
              priority={slideIndex === 0}
            />
          </motion.div>
        );
      })}

      <div className="about-scrim" aria-hidden="true" />

      <div className="container about-inner">
        <div className="about-top">
          <SectionLabel light>02 / A SL</SectionLabel>
        </div>

        <div className="about-bottom">
          <div className="about-copy-wrap">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                className="about-copy-block"
                initial={reduced ? { opacity: 1 } : { opacity: 0, x: direction * 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduced ? { opacity: 1 } : { opacity: 0, x: direction * -16 }}
                transition={{ duration: reduced ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <h2 id="about-title">{current.title}</h2>
                <p>{current.text}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <span className="sr-only" aria-live="polite" aria-atomic="true">
        {current.number} de 0{total}: {current.title}
      </span>

      <div
        className="about-arrows"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <button type="button" aria-label="Pilar anterior" onClick={goPrev}>
          <ArrowLeft size={22} strokeWidth={1.65} aria-hidden="true" />
        </button>
        <button type="button" aria-label="Próximo pilar" onClick={goNext}>
          <ArrowRight size={22} strokeWidth={1.65} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
