"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useIsPresent, useMotionValue, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { formatIndex, type BrandPillarSlide } from "@/config/site";
import { SectionLabel } from "@/components/shared";
import { ResilientImage } from "@/components/resilient-image";

const SWIPE_THRESHOLD = 48;
const HYSTERESIS_PX = 10;
const AUTOPLAY_MS = 5500;
const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function projectMomentum(velocityPxPerSec: number, decelerationRate = 0.996) {
  return ((velocityPxPerSec / 1000) * decelerationRate) / (1 - decelerationRate);
}

function rubberband(offset: number, dimension = 320, constant = 0.55) {
  return (offset * dimension * constant) / (dimension + constant * Math.abs(offset));
}

function PillarCopyBlock({
  slide,
  direction,
  reduced,
}: {
  slide: BrandPillarSlide;
  direction: 1 | -1;
  reduced: boolean | null;
}) {
  const isPresent = useIsPresent();
  return (
    <motion.div
      className="about-copy-block"
      aria-hidden={!isPresent}
      initial={reduced ? { opacity: 0 } : { opacity: 0, x: direction * 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={reduced ? { opacity: 0 } : { opacity: 0, x: direction * -16 }}
      transition={{ duration: reduced ? 0.16 : 0.24, ease: EASE_OUT }}
    >
      <h2 id={isPresent ? "about-title" : undefined}>{slide.title}</h2>
      <p>{slide.text}</p>
    </motion.div>
  );
}

export function BrandPillarsShowcase({ slides }: { slides: BrandPillarSlide[] }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [hoverOrFocusPaused, setHoverOrFocusPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [dragging, setDragging] = useState(false);

  const dragX = useMotionValue(0);
  const pointerState = useRef<{
    id: number;
    startX: number;
    startY: number;
    lockedAxis: "x" | "y" | null;
    samples: { x: number; t: number }[];
  } | null>(null);
  const reduced = useReducedMotion();

  const total = slides.length;
  const paused = userPaused || hoverOrFocusPaused || dragging;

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

  const settleDrag = (velocity = 0) => {
    animate(dragX, 0, reduced ? { duration: 0.14, ease: EASE_OUT } : { type: "spring", bounce: 0, duration: 0.36, velocity });
  };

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
    if (total <= 1 || pointerState.current) return;
    if ((event.target as HTMLElement).closest("button, a")) return;
    pointerState.current = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      lockedAxis: null,
      samples: [{ x: event.clientX, t: performance.now() }],
    };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = pointerState.current;
    if (!state || state.id !== event.pointerId) return;

    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;

    if (!state.lockedAxis) {
      if (Math.abs(dx) < HYSTERESIS_PX && Math.abs(dy) < HYSTERESIS_PX) return;
      if (Math.abs(dx) > Math.abs(dy) * 1.15) {
        state.lockedAxis = "x";
        setDragging(true);
        try {
          event.currentTarget.setPointerCapture(event.pointerId);
        } catch {
          // Pointer capture may not be available on synthetic events.
        }
      } else {
        state.lockedAxis = "y";
        return;
      }
    }

    if (state.lockedAxis !== "x") return;

    const now = performance.now();
    state.samples.push({ x: event.clientX, t: now });
    if (state.samples.length > 5) state.samples.shift();

    if (!reduced) {
      dragX.set(rubberband(dx, 260, 0.55));
    }
  };

  const finishPointer = (event: React.PointerEvent<HTMLDivElement>, cancelled = false) => {
    const state = pointerState.current;
    if (!state || state.id !== event.pointerId) return;
    pointerState.current = null;
    setDragging(false);

    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      try {
        event.currentTarget.releasePointerCapture(event.pointerId);
      } catch {
        // Ignore if capture was already released.
      }
    }

    if (cancelled || state.lockedAxis === "y") {
      settleDrag(0);
      return;
    }

    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;
    const first = state.samples[0];
    const last = state.samples[state.samples.length - 1];
    const dtSec = first && last ? Math.max(0.016, (last.t - first.t) / 1000) : 0.1;
    const velocity = first && last ? (last.x - first.x) / dtSec : 0;
    const projectedDx = dx + projectMomentum(velocity, 0.994);

    const committed =
      (Math.abs(projectedDx) >= SWIPE_THRESHOLD * 1.5 || Math.abs(dx) >= SWIPE_THRESHOLD) &&
      Math.abs(dx) > Math.abs(dy) * 1.15;

    if (committed) {
      if (dx < 0) goNext();
      else goPrev();
    }
    settleDrag(velocity * 0.25);
  };

  return (
    <div
      className={`about-showcase ${dragging ? "is-dragging" : ""}`}
      role="region"
      aria-roledescription="carrossel"
      aria-label="02 / A SL — Pilares da marca"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setHoverOrFocusPaused(true)}
      onMouseLeave={() => setHoverOrFocusPaused(false)}
      onFocusCapture={() => setHoverOrFocusPaused(true)}
      onBlurCapture={event => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setHoverOrFocusPaused(false);
        }
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={event => finishPointer(event, false)}
      onPointerCancel={event => finishPointer(event, true)}
    >
      {/* Full-bleed background photos */}
      {slides.map((slide, slideIndex) => {
        const active = slideIndex === index;
        return (
          <motion.div
            key={slide.id}
            className="about-bg-slide"
            data-pillar={slide.id}
            aria-hidden={!active}
            initial={false}
            animate={{
              opacity: active ? 1 : 0,
              scale: reduced ? 1 : active ? 1 : 1.03,
            }}
            transition={{
              opacity: { duration: reduced ? 0.18 : 0.52, ease: EASE_OUT },
              scale: { duration: reduced ? 0 : 0.72, ease: EASE_OUT },
            }}
            style={{ zIndex: active ? 1 : 0 }}
          >
            <ResilientImage
              src={slide.image.src}
              alt={active ? slide.image.alt : ""}
              fill
              sizes="100vw"
              loading={slideIndex === 0 ? "eager" : "lazy"}
              fallbackClassName="about-bg-fallback"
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
          <motion.div className="about-copy-wrap" style={reduced ? undefined : { x: dragX }}>
            <AnimatePresence initial={false}>
              <PillarCopyBlock key={current.id} slide={current} direction={direction} reduced={reduced} />
            </AnimatePresence>
          </motion.div>

          {total > 1 ? (
            <div className="about-controls">
              <div className="about-dots" role="group" aria-label="Selecionar pilar da marca">
                {slides.map((slide, slideIndex) => {
                  const active = slideIndex === index;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      className={`about-dot ${active ? "is-active" : ""}`}
                      aria-label={`Ir para pilar ${formatIndex(slideIndex + 1)}: ${slide.title}`}
                      aria-current={active ? "true" : undefined}
                      onClick={() => goTo(slideIndex)}
                    />
                  );
                })}
              </div>

              <span className="about-counter" aria-hidden="true">
                {formatIndex(index + 1)} / {formatIndex(total)}
              </span>

              <div className="about-arrows">
                {!reduced ? (
                  <button
                    type="button"
                    aria-label={userPaused ? "Retomar apresentação automática" : "Pausar apresentação automática"}
                    aria-pressed={userPaused}
                    onClick={() => setUserPaused(prev => !prev)}
                  >
                    {userPaused ? <Play size={16} strokeWidth={1.8} aria-hidden="true" /> : <Pause size={16} strokeWidth={1.8} aria-hidden="true" />}
                  </button>
                ) : null}
                <button type="button" aria-label="Pilar anterior" onClick={goPrev}>
                  <ArrowLeft size={20} strokeWidth={1.7} aria-hidden="true" />
                </button>
                <button type="button" aria-label="Próximo pilar" onClick={goNext}>
                  <ArrowRight size={20} strokeWidth={1.7} aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <span className="sr-only" aria-live="polite" aria-atomic="true">
        {formatIndex(index + 1)} de {formatIndex(total)}: {current.title}
      </span>
    </div>
  );
}
