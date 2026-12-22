"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { localePath, type Lang } from "@/lib/i18n";
import type { Service } from "@/lib/site-data";

export default function ServiceCardGrid({
  services,
  lang = "sr",
}: {
  services: Service[];
  lang?: Lang;
}) {
  // Kategorije čiji se preview trenutno pušta.
  const [activePreviews, setActivePreviews] = useState<string[]>([]);

  // Telefoni nemaju hover: tamo se pušta red kartica koji je najbliži
  // sredini ekrana (kartica mora da se vidi bar 60%). Kartice su po dve u
  // redu, pa se puštaju obe iz tog reda.
  const gridRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const grid = gridRef.current;
    if (
      !grid ||
      !window.matchMedia("(hover: none)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const cards = [...grid.querySelectorAll<HTMLElement>("[data-preview]")];
    let frame = 0;
    function pick() {
      frame = 0;
      const middle = window.innerHeight / 2;
      const candidates: Array<{ category: string; distance: number }> = [];
      for (const card of cards) {
        const box = card.getBoundingClientRect();
        const visible =
          Math.min(box.bottom, window.innerHeight) - Math.max(box.top, 0);
        if (!card.dataset.preview || visible / box.height < 0.6) continue;
        candidates.push({
          category: card.dataset.preview,
          distance: Math.abs(box.top + box.height / 2 - middle),
        });
      }
      const closest = Math.min(...candidates.map((c) => c.distance));
      const next = candidates
        .filter((c) => c.distance - closest < 2)
        .map((c) => c.category);
      setActivePreviews((current) =>
        current.join() === next.join() ? current : next,
      );
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(pick);
    }
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  function startPreview(event: PointerEvent<HTMLElement>, category: string) {
    if (event.pointerType === "mouse") {
      setActivePreviews([category]);
    }
  }

  function startKeyboardPreview(category: string) {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      setActivePreviews([category]);
    }
  }

  return (
    <div className="service-grid" ref={gridRef}>
      {services.map((service, index) => (
        <Link
          className="service-card"
          data-preview={service.previewVideo ? service.category : undefined}
          href={localePath(lang, `/portfolio#${service.category}`)}
          key={service.category}
          onBlur={() => setActivePreviews([])}
          onFocus={() => startKeyboardPreview(service.category)}
          onPointerEnter={(event) => startPreview(event, service.category)}
          onPointerLeave={(event) => {
            if (event.pointerType === "mouse") setActivePreviews([]);
          }}
        >
          <div className="service-card__media">
            <Image
              alt={
                service.imageAlt ??
                (lang === "en"
                  ? `Illustrative placeholder for the ${service.title} service`
                  : `Ilustrativni vizuelni placeholder za uslugu ${service.title}`)
              }
              fill
              loading={index === 0 ? "eager" : "lazy"}
              sizes="(max-width: 680px) 46vw, (max-width: 900px) 45vw, 24vw"
              src={service.image}
            />
            {service.previewVideo &&
            activePreviews.includes(service.category) ? (
              <video
                aria-hidden="true"
                autoPlay
                className="service-card__video"
                loop
                muted
                playsInline
                poster={service.image}
                src={service.previewVideo}
              />
            ) : null}
            <span className="service-card__number">
              0{index + 1} / 04
            </span>
            <span aria-hidden="true" className="service-card__icon">
              ↗
            </span>
          </div>
          <div className="service-card__copy">
            <div>
              <h3>{service.title}</h3>
              <p>{service.shortDescription}</p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
