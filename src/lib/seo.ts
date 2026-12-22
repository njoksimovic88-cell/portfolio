import type { Metadata } from "next";
import { enPathFor, type Lang } from "@/lib/i18n";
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
  lang = "sr",
}: {
  title: string;
  description: string;
  /** Srpska putanja stranice; za `lang: "en"` sama se prevodi u /en/... */
  path: string;
  lang?: Lang;
  /** Kraći naslov za Viber/WhatsApp karticu; podrazumevano isto što i `title`. */
  shareTitle?: string;
}): Metadata {
  const ogTitle = shareTitle ?? title;
  const enPath = enPathFor(path);
  const ownPath = lang === "en" ? enPath : path;
  return {
    title,
    description,
    alternates: {
      canonical: ownPath,
      // hreflang: Google zna da su srpska i engleska stranica ista stranica.
      languages: { sr: path, en: enPath, "x-default": path },
    },
    openGraph: {
      type: "website",
      locale: lang === "en" ? "en_US" : "sr_RS",
      alternateLocale: lang === "en" ? "sr_RS" : "en_US",
      siteName: profile.name,
      url: ownPath,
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
