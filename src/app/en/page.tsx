import { pageMetadata } from "@/lib/seo";
import HomePage, { homeMeta } from "@/components/pages/home-page";

export const metadata = pageMetadata({
  ...homeMeta.en,
  path: "/",
  lang: "en",
});

export default function Page() {
  return <HomePage lang="en" />;
}
