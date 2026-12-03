"use client";
import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { SiteImage } from "@/config/site";

export function Gallery({ images }: { images: SiteImage[] }) {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  if (!images.length) return null;
  const current = images[index];

  return (
    <div className="gallery" role="region" aria-roledescription="carrossel" aria-label="Ambientes ilustrativos de coworking">
      {images.length > 1 ? (
        <div className="gallery-tabs" role="tablist" aria-label="Selecionar ambiente de coworking">
          {images.map((item, itemIndex) => {
            const active = itemIndex === index;
            return (
              <button
                key={item.src}
                type="button"
                role="tab"
                aria-selected={active}
                className={`gallery-tab ${active ? "is-active" : ""}`}
                onClick={() => setIndex(itemIndex)}
              >
                <span className="gallery-tab-index">0{itemIndex + 1}</span>
                <span>{item.badge ?? item.title ?? `Ambiente ${itemIndex + 1}`}</span>
              </button>
            );
          })}
        </div>
      ) : null}

      <div className="gallery-photo">
        <motion.div
          key={current.src}
          className="gallery-frame"
          initial={{ opacity: reduced ? 1 : 0.65 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduced ? 0 : 0.28, ease: [0.23, 1, 0.32, 1] }}
        >
          <Image src={current.src} alt={current.alt} fill sizes="(max-width: 899px) 100vw, 60vw" />
          <div className="gallery-scrim" aria-hidden="true" />
        </motion.div>
        {current.badge ? <span className="photo-tag tag-top">{current.badge}</span> : null}
        {current.title ? (
          <div className="gallery-overlay-info">
            <h3>{current.title}</h3>
            {current.subtitle ? <p>{current.subtitle}</p> : null}
          </div>
        ) : null}
      </div>

      <div className="gallery-footer">
        <p>{current.caption}</p>
        {images.length > 1 ? (
          <div className="gallery-controls">
            <button
              type="button"
              aria-label="Imagem anterior"
              onClick={() => setIndex((index + images.length - 1) % images.length)}
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <span aria-live="polite" aria-atomic="true">
              0{index + 1} / 0{images.length}
            </span>
            <button
              type="button"
              aria-label="Próxima imagem"
              onClick={() => setIndex((index + 1) % images.length)}
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
