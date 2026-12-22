import type { MetadataRoute } from "next";
import { enPathFor } from "@/lib/i18n";
import { portfolioWorks as portfolioItems, siteUrl } from "@/lib/site-data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/usluge", "/portfolio", "/o-meni", "/kontakt"];
  const caseStudies = portfolioItems
    .map((item) => item.detailHref)
    .filter((href): href is string => Boolean(href));

  // Svaka stranica dvaput: srpska i engleska (/en), sa hreflang vezom.
  return [...pages, ...caseStudies].flatMap((path) => {
    const sr = `${siteUrl}${path}`;
    const en = `${siteUrl}${enPathFor(path || "/")}`;
    const languages = { sr, en };
    return [
      {
        url: sr,
        changeFrequency: "monthly" as const,
        priority: path === "" ? 1 : 0.7,
        alternates: { languages },
      },
      {
        url: en,
        changeFrequency: "monthly" as const,
        priority: path === "" ? 0.9 : 0.6,
        alternates: { languages },
      },
    ];
  });
}
