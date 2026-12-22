import { pageMetadata } from "@/lib/seo";
import ServicesPage, { servicesMeta } from "@/components/pages/services-page";

export const metadata = pageMetadata({
  ...servicesMeta.en,
  path: "/usluge",
  lang: "en",
});

export default function Page() {
  return <ServicesPage lang="en" />;
}
