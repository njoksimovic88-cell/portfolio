import type { Metadata } from "next";
import { profile } from "@/lib/site-data";

/**
 * Naslov, opis i pregled linka (Open Graph / Twitter) za jednu stranicu.
 * Slika pregleda dolazi iz `opengraph-image.jpg` u folderu rute (ili najbližeg
 * roditelja), pa ovde ne navodimo `images` — Next.js je sam dodaje.
 * Next.js `openGraph` objekte ne spaja nego menja, zato svaka stranica ide kroz
 * ovaj helper da bi zadržala zajednička polja (siteName, locale…).
 */
export function pageMetadata({
  title,
  description,
  path,
  shareTitle,
}: {
  title: string;
  description: string;
  path: string;
  /** Kraći naslov za Viber/WhatsApp karticu; podrazumevano isto što i `title`. */
  shareTitle?: string;
}): Metadata {
  const ogTitle = shareTitle ?? title;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "sr_RS",
      siteName: profile.name,
      url: path,
      title: ogTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
    },
  };
}
