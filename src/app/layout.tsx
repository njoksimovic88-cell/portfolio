import type { Metadata } from "next";
import localFont from "next/font/local";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { pageMetadata } from "@/lib/seo";
import { homeMeta } from "@/components/pages/home-page";
import { siteUrl } from "@/lib/site-data";
import "./globals.css";

// Fontovi su u projektu (src/app/fonts), pa build ne zavisi od Google Fonts-a.
const geistSans = localFont({
  variable: "--font-geist-sans",
  src: "./fonts/Geist-Variable.woff2",
  weight: "100 900",
});

const geistMono = localFont({
  variable: "--font-geist-mono",
  src: "./fonts/GeistMono-Variable.woff2",
  weight: "100 900",
});

export const metadata: Metadata = {
  // Apsolutni linkovi za og:image / og:url (Viber, WhatsApp, Facebook to traže).
  metadataBase: new URL(siteUrl),
  ...pageMetadata({ ...homeMeta.sr, path: "/" }),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="sr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <main className="site-main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
