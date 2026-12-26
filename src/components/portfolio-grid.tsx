"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";
import {
  content,
  type PortfolioWork,
  type ServiceCategory,
} from "@/lib/site-data";

function isServiceCategory(value: string): value is ServiceCategory {
  return value in content.sr.categoryLabels;
}

const categories: ServiceCategory[] = ["snimanje", "dron", "reels", "ai", "web"];

const labels = {
  sr: {
    all: "Svi radovi",
    filter: "Filter radova po kategoriji",
    open: "Otvori projekat",
    newTab: "novi tab",
    placeholder: "Ilustrativni placeholder za rad",
    featured: "Najnoviji projekat",
  },
  en: {
    all: "All work",
    filter: "Filter work by category",
    open: "Open project",
    newTab: "new tab",
    placeholder: "Illustrative placeholder for",
    featured: "Latest project",
  },
};

export default function PortfolioGrid({
  works,
  lang = "sr",
}: {
  works: PortfolioWork[];
  lang?: Lang;
}) {
  const t = labels[lang];
  const categoryLabels = content[lang].categoryLabels;
  const filters: Array<{ value: ServiceCategory | "sve"; label: string }> = [
    { value: "sve", label: t.all },
    ...categories.map((value) => ({ value, label: categoryLabels[value] })),
  ];
  const [filter, setFilter] = useState<ServiceCategory | "sve">("sve");
  const [activePreview, setActivePreview] = useState<string | null>(null);

  useEffect(() => {
    function syncHash() {
      const category = window.location.hash.slice(1);
      if (isServiceCategory(category)) {
        setFilter(category);
      }
    }

    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  function selectFilter(value: ServiceCategory | "sve") {
    setFilter(value);
    const nextHash = value === "sve" ? "" : `#${value}`;
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${window.location.search}${nextHash}`,
    );
  }

  const visibleWorks =
    filter === "sve" ? works : works.filter((work) => work.category === filter);

  // Telefoni nemaju hover: tamo se preview pušta kad je kartica
  // (bar 60%) na ekranu — uvek samo jedan, onaj koji se najviše vidi.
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
    const ratios = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const title = (entry.target as HTMLElement).dataset.preview;
          if (title) ratios.set(title, entry.intersectionRatio);
        }
        let best: string | null = null;
        let bestRatio = 0.6;
        for (const [title, ratio] of ratios) {
          if (ratio >= bestRatio) {
            best = title;
            bestRatio = ratio;
          }
        }
        setActivePreview(best);
      },
      { threshold: [0, 0.6, 0.8, 1] },
    );
    grid
      .querySelectorAll<HTMLElement>("[data-preview]")
      .forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [filter]);

  return (
    <>
      <div aria-label={t.filter} className="filter-list">
        {filters.map((item) => (
          <button
            aria-pressed={filter === item.value}
            className="filter-button"
            key={item.value}
            onClick={() => selectFilter(item.value)}
            type="button"
          >
            {item.label}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="work-grid" ref={gridRef}>
        {visibleWorks.map((work) => (
          <article
            className={
              work.featured ? "work-card work-card--featured" : "work-card"
            }
            data-preview={work.previewVideo ? work.title : undefined}
            key={work.title}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse" && work.previewVideo) {
                setActivePreview(work.title);
              }
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") setActivePreview(null);
            }}
          >
            <div className="work-card__media">
              <Image
                alt={
                  work.imageAlt ??
                  `${t.placeholder}: ${work.title}`
                }
                fill
                sizes={
                  work.featured
                    ? "(max-width: 1280px) 100vw, 1200px"
                    : "(max-width: 680px) 100vw, 50vw"
                }
                src={work.image}
              />
              {work.previewVideo && activePreview === work.title ? (
                <video
                  aria-hidden="true"
                  autoPlay
                  className="work-card__preview-video"
                  loop
                  muted
                  playsInline
                  poster={work.image}
                  preload="none"
                  src={work.previewVideo}
                />
              ) : null}
              {work.detailHref ? (
                <Link
                  aria-label={`${t.open} ${work.title}`}
                  className="work-card__media-link"
                  href={work.detailHref}
                />
              ) : work.externalHref ? (
                <a
                  aria-label={`${t.open} ${work.title} (${t.newTab})`}
                  className="work-card__media-link"
                  href={work.externalHref}
                  rel="noreferrer"
                  target="_blank"
                />
              ) : null}
              <span className="work-card__kind">{work.kind}</span>
              {work.featured ? (
                <span className="work-card__badge">
                  {work.badge ?? t.featured}
                </span>
              ) : null}
              {work.kind === "video" && activePreview !== work.title ? (
                <span aria-hidden="true" className="work-card__play">
                  ▷
                </span>
              ) : null}
            </div>
            <div className="work-card__details">
              <div>
                <h2>{work.title}</h2>
                <p>{work.description}</p>
              </div>
              <span className="work-card__category">
                {categoryLabels[work.category]}
              </span>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
