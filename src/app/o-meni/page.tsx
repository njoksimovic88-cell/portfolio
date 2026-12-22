import { pageMetadata } from "@/lib/seo";
import AboutPage, { aboutMeta } from "@/components/pages/about-page";

export const metadata = pageMetadata({
  ...aboutMeta.sr,
  path: "/o-meni",
});

export default function Page() {
  return <AboutPage lang="sr" />;
}
