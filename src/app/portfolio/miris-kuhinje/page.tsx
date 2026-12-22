import { pageMetadata } from "@/lib/seo";
import { MirisKuhinjePage, mirisMeta } from "@/components/pages/project-pages";

export const metadata = pageMetadata({
  ...mirisMeta.sr,
  path: "/portfolio/miris-kuhinje",
});

export default function Page() {
  return <MirisKuhinjePage lang="sr" />;
}
