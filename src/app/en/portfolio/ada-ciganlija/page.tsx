import { pageMetadata } from "@/lib/seo";
import { AdaCiganlijaPage, adaMeta } from "@/components/pages/project-pages";

export const metadata = pageMetadata({
  ...adaMeta.en,
  path: "/portfolio/ada-ciganlija",
  lang: "en",
});

export default function Page() {
  return <AdaCiganlijaPage lang="en" />;
}
