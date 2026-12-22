import { pageMetadata } from "@/lib/seo";
import ServicesPage, { servicesMeta } from "@/components/pages/services-page";

export const metadata = pageMetadata({
  ...servicesMeta.sr,
  path: "/usluge",
});

export default function Page() {
  return <ServicesPage lang="sr" />;
}
