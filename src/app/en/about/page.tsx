import { pageMetadata } from "@/lib/seo";
import AboutPage, { aboutMeta } from "@/components/pages/about-page";

export const metadata = pageMetadata({
  ...aboutMeta.en,
  path: "/o-meni",
  lang: "en",
});

export default function Page() {
  return <AboutPage lang="en" />;
}
