"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { animate, inView } from "motion";

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    // Only prime elements starting below the current fold so above-the-fold SSR content never flickers.
    const rect = node.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.96) return;

    node.style.opacity = "0";
    node.style.transform = "translateY(14px)";

    const resetImmediate = () => {
      node.style.opacity = "";
      node.style.transform = "";
    };

    const onMediaChange = () => {
      if (media.matches) resetImmediate();
    };
    media.addEventListener("change", onMediaChange);

    const stopInView = inView(
      node,
      element => {
        const controls = animate(
          element,
          {
            opacity: [0, 1],
            transform: ["translateY(14px)", "translateY(0px)"],
          },
          {
            duration: 0.42,
            ease: [0.23, 1, 0.32, 1],
          },
        );
        void controls.finished.then(resetImmediate);
      },
      { margin: "0px 0px -24px 0px" },
    );

    return () => {
      media.removeEventListener("change", onMediaChange);
      stopInView();
      resetImmediate();
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
