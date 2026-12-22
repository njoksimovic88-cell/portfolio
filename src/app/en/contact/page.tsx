import { pageMetadata } from "@/lib/seo";
import ContactPage, { contactMeta } from "@/components/pages/contact-page";

export const metadata = pageMetadata({
  ...contactMeta.en,
  path: "/kontakt",
  lang: "en",
});

export default function Page() {
  return <ContactPage lang="en" />;
}
