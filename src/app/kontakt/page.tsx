import { pageMetadata } from "@/lib/seo";
import ContactPage, { contactMeta } from "@/components/pages/contact-page";

export const metadata = pageMetadata({
  ...contactMeta.sr,
  path: "/kontakt",
});

export default function Page() {
  return <ContactPage lang="sr" />;
}
