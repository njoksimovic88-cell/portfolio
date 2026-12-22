import { pageMetadata } from "@/lib/seo";
import { AdaCiganlijaPage, adaMeta } from "@/components/pages/project-pages";

export const metadata = pageMetadata({
  ...adaMeta.sr,
  path: "/portfolio/ada-ciganlija",
});

export default function Page() {
  return <AdaCiganlijaPage lang="sr" />;
}
