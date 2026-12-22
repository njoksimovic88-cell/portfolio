import { pageMetadata } from "@/lib/seo";
import { AiUgcPage, aiUgcMeta } from "@/components/pages/project-pages";

export const metadata = pageMetadata({
  ...aiUgcMeta.en,
  path: "/portfolio/ai-ugc-reklama",
  lang: "en",
});

export default function Page() {
  return <AiUgcPage lang="en" />;
}
