"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  categoryLabels,
  type PortfolioWork,
  type ServiceCategory,
} from "@/lib/site-data";

function isServiceCategory(value: string): value is ServiceCategory {
  return value in categoryLabels;
}

const filters: Array<{ value: ServiceCategory | "sve"; label: string }> = [
  { value: "sve", label: "Svi radovi" },
  { value: "snimanje", label: "Snimanje" },
  { value: "dron", label: "Dron" },
  { value: "reels", label: "Reels" },
  { value: "web", label: "Web" },
];

export default function PortfolioGrid({
  works,
}: {
  works: PortfolioWork[];
}) {
  const [filter, setFilter] = useState<ServiceCategory | "sve">("sve");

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

  return (
    <>
      <div aria-label="Filter radova po kategoriji" className="filter-list">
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
      <div aria-live="polite" className="work-grid">
        {visibleWorks.map((work) => (
          <article className="work-card" key={work.title}>
            <div className="work-card__media">
              <Image
                alt={`Ilustrativni placeholder za rad: ${work.title}`}
                fill
                sizes="(max-width: 680px) 100vw, 50vw"
                src={work.image}
              />
              <span className="work-card__kind">{work.kind}</span>
              {work.kind !== "fotografija" ? (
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
