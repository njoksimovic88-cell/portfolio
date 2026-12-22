import { pageMetadata } from "@/lib/seo";
import PortfolioPage, { portfolioMeta } from "@/components/pages/portfolio-page";

export const metadata = pageMetadata({
  ...portfolioMeta.en,
  path: "/portfolio",
  lang: "en",
});

export default function Page() {
  return <PortfolioPage lang="en" />;
}
