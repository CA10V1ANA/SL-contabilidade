"use client";
import { useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { formatIndex, type SiteImage } from "@/config/site";
import { ResilientImage } from "./resilient-image";

const SWIPE_THRESHOLD = 44;
const HYSTERESIS_PX = 10;
const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function rubberband(offset: number, dimension = 240, constant = 0.5) {
  return (offset * dimension * constant) / (dimension + constant * Math.abs(offset));
}

export function Gallery({ images }: { images: SiteImage[] }) {
  const [index, setIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dragX = useMotionValue(0);
  const pointerState = useRef<{
    id: number;
    startX: number;
    startY: number;
    lockedAxis: "x" | "y" | null;
    samples: { x: number; t: number }[];
  } | null>(null);
  const reduced = useReducedMotion();

  if (!images.length) return null;
  const current = images[index] ?? images[0];

  const goPrev = () => setIndex(prev => (prev + images.length - 1) % images.length);
  const goNext = () => setIndex(prev => (prev + 1) % images.length);

  function handleTabKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) {
    let nextIndex = -1;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (currentIndex + 1) % images.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (currentIndex - 1 + images.length) % images.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = images.length - 1;
    }
    if (nextIndex !== -1) {
      event.preventDefault();
      setIndex(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  }

  function settleDrag(velocity = 0) {
    animate(dragX, 0, reduced ? { duration: 0.14, ease: EASE_OUT } : { type: "spring", bounce: 0, duration: 0.34, velocity });
  }

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (images.length <= 1 || pointerState.current) return;
    pointerState.current = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      lockedAxis: null,
      samples: [{ x: event.clientX, t: performance.now() }],
    };
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const state = pointerState.current;
    if (!state || state.id !== event.pointerId) return;
    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;

    if (!state.lockedAxis) {
      if (Math.abs(dx) < HYSTERESIS_PX && Math.abs(dy) < HYSTERESIS_PX) return;
      if (Math.abs(dx) > Math.abs(dy) * 1.15) {
        state.lockedAxis = "x";
        try {
          event.currentTarget.setPointerCapture(event.pointerId);
        } catch {
          // Ignore on synthetic events.
        }
      } else {
        state.lockedAxis = "y";
        return;
      }
    }

    if (state.lockedAxis !== "x") return;
    state.samples.push({ x: event.clientX, t: performance.now() });
    if (state.samples.length > 5) state.samples.shift();
    if (!reduced) dragX.set(rubberband(dx));
  }

  function finishPointer(event: React.PointerEvent<HTMLDivElement>, cancelled = false) {
    const state = pointerState.current;
    if (!state || state.id !== event.pointerId) return;
    pointerState.current = null;
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      try {
        event.currentTarget.releasePointerCapture(event.pointerId);
      } catch {
        // Ignore if already released.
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
    const projectedDx = dx + ((velocity / 1000) * 0.994) / (1 - 0.994);

    if ((Math.abs(projectedDx) >= SWIPE_THRESHOLD * 1.4 || Math.abs(dx) >= SWIPE_THRESHOLD) && Math.abs(dx) > Math.abs(dy) * 1.15) {
      if (dx < 0) goNext();
      else goPrev();
    }
    settleDrag(velocity * 0.2);
  }

  return (
    <div className="gallery" role="region" aria-roledescription="carrossel" aria-label="Ambientes ilustrativos de coworking">
      {images.length > 1 ? (
        <div className="gallery-tabs" role="tablist" aria-label="Selecionar ambiente de coworking">
          {images.map((item, itemIndex) => {
            const active = itemIndex === index;
            return (
              <button
                key={`${item.src}-${itemIndex}`}
                ref={node => {
                  tabRefs.current[itemIndex] = node;
                }}
                type="button"
                role="tab"
                aria-selected={active}
                tabIndex={active ? 0 : -1}
                className={`gallery-tab ${active ? "is-active" : ""}`}
                onClick={() => setIndex(itemIndex)}
                onKeyDown={event => handleTabKeyDown(event, itemIndex)}
              >
                <span className="gallery-tab-index">{formatIndex(itemIndex + 1)}</span>
                <span>{item.badge ?? item.title ?? `Ambiente ${itemIndex + 1}`}</span>
              </button>
            );
          })}
        </div>
      ) : null}

      <div
        className="gallery-photo"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={event => finishPointer(event, false)}
        onPointerCancel={event => finishPointer(event, true)}
      >
        {images.map((item, itemIndex) => {
          const active = itemIndex === index;
          return (
            <motion.div
              key={`${item.src}-${itemIndex}`}
              className="gallery-frame"
              aria-hidden={!active}
              initial={false}
              animate={{ opacity: active ? 1 : 0 }}
              transition={{ duration: reduced ? 0.14 : 0.24, ease: EASE_OUT }}
              style={{ zIndex: active ? 1 : 0 }}
            >
              <ResilientImage
                src={item.src}
                alt={active ? item.alt : ""}
                fill
                sizes="(max-width: 899px) 100vw, 60vw"
                fallbackClassName="gallery-bg-fallback"
              />
              <div className="gallery-scrim" aria-hidden="true" />
            </motion.div>
          );
        })}

        <motion.div className="gallery-photo-content" style={reduced ? undefined : { x: dragX }}>
          <div className="gallery-photo-top">
            {current.badge ? <span className="photo-tag">{current.badge}</span> : null}
          </div>
          {current.title ? (
            <div className="gallery-overlay-info">
              <h3>{current.title}</h3>
              {current.subtitle ? <p>{current.subtitle}</p> : null}
            </div>
          ) : null}
        </motion.div>
      </div>

      <div className="gallery-footer">
        <p>{current.caption}</p>
        {images.length > 1 ? (
          <div className="gallery-controls">
            <button type="button" aria-label="Imagem anterior" onClick={goPrev}>
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <span aria-live="polite" aria-atomic="true">
              {formatIndex(index + 1)} / {formatIndex(images.length)}
            </span>
            <button type="button" aria-label="Próxima imagem" onClick={goNext}>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
