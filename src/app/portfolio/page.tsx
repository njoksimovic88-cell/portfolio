import { pageMetadata } from "@/lib/seo";
import PortfolioPage, { portfolioMeta } from "@/components/pages/portfolio-page";

export const metadata = pageMetadata({
  ...portfolioMeta.sr,
  path: "/portfolio",
});

export default function Page() {
  return <PortfolioPage lang="sr" />;
}
