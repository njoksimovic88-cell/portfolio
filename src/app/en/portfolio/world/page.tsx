import { pageMetadata } from "@/lib/seo";
import { SvetPage, svetMeta } from "@/components/pages/project-pages";

export const metadata = pageMetadata({
  ...svetMeta.en,
  path: "/portfolio/svet",
  lang: "en",
});

export default function Page() {
  return <SvetPage lang="en" />;
}
