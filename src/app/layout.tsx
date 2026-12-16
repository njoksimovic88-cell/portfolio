import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { pageMetadata } from "@/lib/seo";
import { profile, siteUrl } from "@/lib/site-data";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // Apsolutni linkovi za og:image / og:url (Viber, WhatsApp, Facebook to traže).
  metadataBase: new URL(siteUrl),
  ...pageMetadata({
    title: `Video produkcija, dron i web | ${profile.name}`,
    shareTitle: `${profile.name} — video produkcija, dron i web`,
    description:
      "Video sadržaj i kompletni sajtovi za firme, salone i lokalne biznise — od dizajna do domena i analitike. Više od 12 godina i 30.000+ sati snimanja u televizijskoj produkciji.",
    path: "/",
  }),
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
