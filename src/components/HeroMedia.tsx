"use client";

import { useEffect, useRef } from "react";

type HeroMediaProps = {
  className?: string;
};

export function HeroMedia({ className = "" }: HeroMediaProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      video.pause();
      video.currentTime = 0;
      return;
    }

    const play = () => {
      void video.play().catch(() => undefined);
    };

    play();

    const onVisibility = () => {
      if (document.visibilityState === "visible") play();
    };

    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  return (
    <video
      ref={videoRef}
      className={className}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-label="Deep-sea matured honey bottle glowing on the ocean floor"
    >
      <source src="/assets/videos/HeroAnimation.webm" type="video/webm" />
      <source src="/assets/videos/HeroAnimation.mp4" type="video/mp4" />
    </video>
  );
}
