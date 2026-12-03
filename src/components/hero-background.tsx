"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export function HeroBackground({ poster, videoSrc }: { poster: string; videoSrc: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [allowMotion, setAllowMotion] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      const enabled = !media.matches;
      setAllowMotion(enabled);
      if (!enabled) {
        setReady(false);
        videoRef.current?.pause();
      }
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!allowMotion) return;
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    const promise = video.play();
    if (promise) {
      promise.catch(() => {
        // Fallback silently to the static poster image if autoplay is blocked.
      });
    }
  }, [allowMotion]);

  return (
    <>
      <Image src={poster} alt="" fill priority sizes="100vw" className="hero-photo" />
      {allowMotion ? (
        <video
          ref={videoRef}
          className={`hero-video ${ready ? "is-ready" : ""}`}
          src={videoSrc}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          tabIndex={-1}
          aria-hidden="true"
          onCanPlay={() => setReady(true)}
          onPlaying={() => setReady(true)}
        />
      ) : null}
    </>
  );
}
