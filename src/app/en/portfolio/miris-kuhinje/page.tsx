import { pageMetadata } from "@/lib/seo";
import { MirisKuhinjePage, mirisMeta } from "@/components/pages/project-pages";

export const metadata = pageMetadata({
  ...mirisMeta.en,
  path: "/portfolio/miris-kuhinje",
  lang: "en",
});

export default function Page() {
  return <MirisKuhinjePage lang="en" />;
}
