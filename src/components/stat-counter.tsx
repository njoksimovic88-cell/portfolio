"use client";

import { useEffect, useRef } from "react";

type StatCounterProps = {
  value: number;
  suffix?: string;
  label: string;
  /** Format broja: „30.000" (sr) ili "30,000" (en). */
  locale?: string;
};

/**
 * Broj koji se jednom odbroji kad uđe u ekran (obrazac 21st „Number Ticker").
 * Server i „smanji pokrete" odmah prikazuju konačnu vrednost; animacija piše
 * direktno u DOM da ne bi pravila render po frejmu.
 */
export default function StatCounter({
  value,
  suffix = "",
  label,
  locale = "sr-RS",
}: StatCounterProps) {
  const format = (n: number) => n.toLocaleString(locale);
  const numberRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = numberRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const write = (n: number) => {
      el.textContent = `${n.toLocaleString(locale)}${suffix}`;
    };
    let frame = 0;
    write(0);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 1400;
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          write(Math.round(value * (1 - Math.pow(1 - t, 3))));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      write(value);
    };
  }, [value, suffix, locale]);

  return (
    <div className="stat">
      <span className="stat__value">
        <span ref={numberRef} aria-hidden="true">
          {format(value)}
          {suffix}
        </span>
        <span className="sr-only">
          {format(value)}
          {suffix}
        </span>
      </span>
      <span className="stat__label">{label}</span>
    </div>
  );
}
