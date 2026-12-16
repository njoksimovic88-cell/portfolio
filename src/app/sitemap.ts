import type { MetadataRoute } from "next";
import { portfolioWorks as portfolioItems, siteUrl } from "@/lib/site-data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/usluge", "/portfolio", "/o-meni", "/kontakt"];
  const caseStudies = portfolioItems
    .map((item) => item.detailHref)
    .filter((href): href is string => Boolean(href));

  return [...pages, ...caseStudies].map((path) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
