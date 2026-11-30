import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Miris kuhinje – pilot kulinarske emisije | Portfolio",
  shareTitle: "Miris kuhinje – pilot kulinarske emisije — Nemanja Joksimović",
  description:
    "Pogledaj pilot kulinarske emisije Miris kuhinje iz portfolio radova Nemanje Joksimovića.",
  path: "/portfolio/miris-kuhinje",
});

export default function MirisKuhinjePage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-wrap page-heading project-heading">
          <Link className="text-link project-back-link" href="/portfolio">
            <span aria-hidden="true">←</span> Nazad na portfolio
          </Link>
          <p className="eyebrow">Snimanje · Kulinarska emisija</p>
          <h1>Miris kuhinje – pilot kulinarske emisije</h1>
          <p className="page-heading__description">
            Pilot epizoda kulinarske emisije — priča, atmosfera i ukusi
            predstavljeni kroz pokretne slike.
          </p>
        </div>
      </section>
      <section className="section project-video-section">
        <div className="page-wrap">
          <video
            aria-label="Miris kuhinje – pilot kulinarske emisije"
            className="project-video"
            controls
            playsInline
            poster="/videos/miris-kuhinje-poster.jpg"
            preload="metadata"
          >
            <source src="/videos/miris-kuhinje.mp4" type="video/mp4" />
            Vaš pregledač ne podržava reprodukciju ovog video snimka.
          </video>
          <p className="project-video-caption">
            Pilot kulinarske emisije „Miris kuhinje“.
          </p>
        </div>
      </section>
    </>
  );
}
