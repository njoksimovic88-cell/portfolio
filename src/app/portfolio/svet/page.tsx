import { pageMetadata } from "@/lib/seo";
import { SvetPage, svetMeta } from "@/components/pages/project-pages";

export const metadata = pageMetadata({
  ...svetMeta.sr,
  path: "/portfolio/svet",
});

export default function Page() {
  return <SvetPage lang="sr" />;
}
