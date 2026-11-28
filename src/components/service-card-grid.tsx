"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type PointerEvent } from "react";
import type { Service } from "@/lib/site-data";

export default function ServiceCardGrid({
  services,
}: {
  services: Service[];
}) {
  const [activePreview, setActivePreview] = useState<string | null>(null);

  function startPreview(event: PointerEvent<HTMLElement>, category: string) {
    if (event.pointerType === "mouse") {
      setActivePreview(category);
    }
  }

  function startKeyboardPreview(category: string) {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      setActivePreview(category);
    }
  }

  return (
    <div className="service-grid">
      {services.map((service, index) => (
        <Link
          className="service-card"
          href={`/portfolio#${service.category}`}
          key={service.category}
          onBlur={() => setActivePreview(null)}
          onFocus={() => startKeyboardPreview(service.category)}
          onPointerEnter={(event) => startPreview(event, service.category)}
          onPointerLeave={() => setActivePreview(null)}
        >
          <div className="service-card__media">
            <Image
              alt={
                service.imageAlt ??
                `Ilustrativni vizuelni placeholder za uslugu ${service.title}`
              }
              fill
              loading={index === 0 ? "eager" : "lazy"}
              sizes="(max-width: 680px) 46vw, (max-width: 900px) 45vw, 24vw"
              src={service.image}
            />
            {service.previewVideo && activePreview === service.category ? (
              <video
                aria-hidden="true"
                autoPlay
                className="service-card__video"
                loop
                muted
                playsInline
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
