"use client";

import { useEffect, useRef, useState } from "react";

import type { Lang } from "@/lib/i18n";

type HeroVideoProps = {
  src: string;
  poster: string;
  lang?: Lang;
};

const labels = {
  sr: { play: "Pusti", pause: "Pauza", playReel: "Pusti showreel", pauseReel: "Pauziraj showreel" },
  en: { play: "Play", pause: "Pause", playReel: "Play showreel", pauseReel: "Pause showreel" },
};

/**
 * Showreel iza naslova. Pušta se samo kad je hero vidljiv i kartica aktivna,
 * poštuje „smanji pokrete" (ostaje poster) i ima vidljivo dugme za pauzu.
 */
export default function HeroVideo({ src, poster, lang = "sr" }: HeroVideoProps) {
  const t = labels[lang];
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const userPaused = useRef(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (reducedMotion) {
      video.pause();
      return;
    }

    let visible = true;
    const update = () => {
      if (visible && !document.hidden && !userPaused.current) {
        video.play().catch(() => setPaused(true));
      } else {
        video.pause();
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(video);
    document.addEventListener("visibilitychange", update);
    update();

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [reducedMotion]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPaused.current = false;
      video.play().catch(() => undefined);
    } else {
      userPaused.current = true;
      video.pause();
    }
  };

  return (
    <>
      <video
        ref={videoRef}
        aria-hidden="true"
        className="hero__video"
        muted
        loop
        playsInline
        preload="metadata"
        poster={poster}
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
      >
        <source src={src} type="video/mp4" />
      </video>
      {reducedMotion ? null : (
        <button
          type="button"
          className="hero__video-toggle"
          onClick={toggle}
          aria-label={paused ? t.playReel : t.pauseReel}
        >
          <span aria-hidden="true">{paused ? "▶" : "❚❚"}</span>
          {paused ? t.play : t.pause}
        </button>
      )}
    </>
  );
}
