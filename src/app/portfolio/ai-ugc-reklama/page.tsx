import { pageMetadata } from "@/lib/seo";
import { AiUgcPage, aiUgcMeta } from "@/components/pages/project-pages";

export const metadata = pageMetadata({
  ...aiUgcMeta.sr,
  path: "/portfolio/ai-ugc-reklama",
});

export default function Page() {
  return <AiUgcPage lang="sr" />;
}
