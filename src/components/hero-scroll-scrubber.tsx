"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type NetworkInfo = { saveData?: boolean };

function frameUrl(index: number) {
  return `/frames/hero/frame_${String(index + 1).padStart(3, "0")}.webp`;
}

export function HeroScrollScrubber({
  poster,
  frameCount = 95,
}: {
  poster: string;
  frameCount?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [allowMotion, setAllowMotion] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: NetworkInfo }).connection;
    const sync = () => {
      const enabled = !media.matches && !connection?.saveData;
      setAllowMotion(enabled);
      if (!enabled) setCanvasReady(false);
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!allowMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const track = canvas.closest<HTMLElement>(".hero-scroll-track");
    const fillBar = track?.querySelector<HTMLElement>("[data-hero-scrub-fill]") ?? null;

    let cancelled = false;
    let readySignaled = false;
    const isMobile = window.innerWidth < 900;
    const frameStep = isMobile ? 2 : 1;
    const images: (HTMLImageElement | null)[] = new Array(frameCount).fill(null);
    let targetProgress = 0;
    let currentProgress = 0;
    let drawnIndex = -1;
    let rafId = 0;
    let lastTime = 0;
    let idleHandle = 0;
    let width = 0;
    let height = 0;
    let lastCssWidth = 0;
    let lastCssHeight = 0;
    let dpr = 1;

    function computeProgress() {
      if (!track) return 0;
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const scrolled = -rect.top;
      return Math.min(1, Math.max(0, scrolled / scrollable));
    }

    function findNearestLoaded(desired: number) {
      if (images[desired]) return desired;
      for (let delta = 1; delta < frameCount; delta++) {
        const right = desired + delta;
        if (right < frameCount && images[right]) return right;
        const left = desired - delta;
        if (left >= 0 && images[left]) return left;
      }
      return -1;
    }

    function drawFrame(index: number, force = false, settled = true) {
      if (!ctx || !canvas || width === 0 || height === 0) return;
      const loadedIndex = findNearestLoaded(index);
      if (loadedIndex === -1) return;
      if (!force && loadedIndex === drawnIndex) return;
      const img = images[loadedIndex];
      if (!img) return;

      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      if (!iw || !ih) return;

      const scale = Math.max(width / iw, height / ih);
      const drawW = iw * scale;
      const drawH = ih * scale;
      const focalX = window.innerWidth < 900 ? 0.72 : 0.5;
      const offsetX = (width - drawW) * focalX;
      const offsetY = (height - drawH) * 0.5;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = settled ? "high" : "medium";
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

      drawnIndex = loadedIndex;
      canvas.dataset.frame = String(loadedIndex);
      if (!readySignaled) {
        readySignaled = true;
        setCanvasReady(true);
      }
    }

    function resize(force = false) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      // Ignore minor mobile URL-bar height jitters when width is unchanged.
      if (!force && Math.abs(rect.width - lastCssWidth) < 1 && Math.abs(rect.height - lastCssHeight) < 80) {
        return;
      }
      lastCssWidth = rect.width;
      lastCssHeight = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      width = Math.max(1, Math.round(rect.width * dpr));
      height = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      drawFrame(Math.round(currentProgress * (frameCount - 1)), true, true);
    }

    function updateHud(progress: number) {
      if (fillBar) {
        fillBar.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
    }

    function tick(now: number) {
      if (cancelled) return;
      const dt = lastTime ? Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000)) : 1 / 60;
      lastTime = now;

      const diff = targetProgress - currentProgress;
      let settled = false;
      if (Math.abs(diff) < 0.0008) {
        currentProgress = targetProgress;
        rafId = 0;
        lastTime = 0;
        settled = true;
      } else {
        // Frame-rate independent exponential smoothing (matches 60Hz and 120Hz displays).
        const alpha = 1 - Math.exp(-12 * dt);
        currentProgress += diff * alpha;
        rafId = window.requestAnimationFrame(tick);
      }
      const desired = Math.round(currentProgress * (frameCount - 1));
      drawFrame(desired, settled, settled);
      updateHud(currentProgress);
    }

    function scheduleTick() {
      targetProgress = computeProgress();
      if (!rafId) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function loadOne(index: number) {
      return new Promise<void>(resolve => {
        if (cancelled || images[index]) {
          resolve();
          return;
        }
        const img = new window.Image();
        img.decoding = "async";
        img.onload = () => {
          if (!cancelled) {
            images[index] = img;
            const desired = Math.round(currentProgress * (frameCount - 1));
            if (drawnIndex === -1 || Math.abs(index - desired) < Math.abs(drawnIndex - desired)) {
              drawFrame(desired, true, true);
            }
          }
          resolve();
        };
        img.onerror = () => resolve();
        img.src = frameUrl(index);
      });
    }

    async function preloadFrames() {
      // Wave 1: frame 0, last frame, and evenly spaced keyframes so full-range scrubbing works immediately.
      const keyframeStep = isMobile ? 8 : 4;
      const wave1: number[] = [0, frameCount - 1];
      for (let i = keyframeStep; i < frameCount - 1; i += keyframeStep) wave1.push(i);
      await Promise.all(wave1.map(loadOne));
      if (cancelled) return;

      // Defer Wave 2 until hero entrance settles so decoding doesn't compete with initial paint.
      await new Promise<void>(resolve => {
        const win = window as Window & {
          requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        };
        if (typeof win.requestIdleCallback === "function") {
          idleHandle = win.requestIdleCallback(() => resolve(), { timeout: 900 });
        } else {
          idleHandle = window.setTimeout(resolve, 650);
        }
      });
      if (cancelled) return;

      // Wave 2: backfill intermediate frames in small parallel batches.
      const wave2: number[] = [];
      for (let i = frameStep; i < frameCount - 1; i += frameStep) {
        if (i % keyframeStep !== 0) wave2.push(i);
      }
      const batchSize = isMobile ? 4 : 6;
      for (let i = 0; i < wave2.length && !cancelled; i += batchSize) {
        await Promise.all(wave2.slice(i, i + batchSize).map(loadOne));
      }
    }

    const onResize = () => resize(false);

    targetProgress = computeProgress();
    currentProgress = targetProgress;
    updateHud(currentProgress);
    resize(true);
    void preloadFrames();

    window.addEventListener("scroll", scheduleTick, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      const win = window as Window & { cancelIdleCallback?: (id: number) => void };
      if (idleHandle) {
        if (typeof win.cancelIdleCallback === "function") win.cancelIdleCallback(idleHandle);
        else window.clearTimeout(idleHandle);
      }
      window.removeEventListener("scroll", scheduleTick);
      window.removeEventListener("resize", onResize);
    };
  }, [allowMotion, frameCount]);

  return (
    <>
      <Image src={poster} alt="" fill preload sizes="100vw" className="hero-photo" />
      {allowMotion ? (
        <canvas
          ref={canvasRef}
          className={`hero-canvas ${canvasReady ? "is-ready" : ""}`}
          data-frame="0"
          aria-hidden="true"
        />
      ) : null}
    </>
  );
}
