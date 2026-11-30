import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "AI UGC reklama | Portfolio",
  shareTitle: "AI UGC reklama — Nemanja Joksimović",
  description:
    "Uspravna AI UGC reklama za Reels i TikTok: scenario, AI naracija u ElevenLabs-u i avatar u HeyGen-u.",
  path: "/portfolio/ai-ugc-reklama",
});

export default function AiUgcReklamaPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-wrap page-heading project-heading">
          <Link className="text-link project-back-link" href="/portfolio">
            <span aria-hidden="true">←</span> Nazad na portfolio
          </Link>
          <p className="eyebrow">Reels · AI video</p>
          <h1>AI UGC reklama</h1>
          <p className="page-heading__description">
            Sedamnaest sekundi, uspravni format za Reels i TikTok. Tekst sam
            napisao sam, glas sam generisao u ElevenLabs-u, a avatar u
            HeyGen-u prati taj snimak.
          </p>
        </div>
      </section>
      <section className="section project-video-section">
        <div className="page-wrap">
          <video
            aria-label="AI UGC reklama, 17 sekundi"
            className="project-video project-video--vertical"
            controls
            playsInline
            poster="/videos/ai-ugc-reklama-poster.jpg"
            preload="metadata"
          >
            <source src="/videos/ai-ugc-reklama.mp4" type="video/mp4" />
            Vaš pregledač ne podržava reprodukciju ovog video snimka.
          </video>
          <p className="project-video-caption">
            Zašto glas iz drugog alata: HeyGen na srpskom pogrešno izgovara
            imena brendova, pa naraciju pravim u ElevenLabs-u, a HeyGen
            koristim samo za lik. Koncept rađen kao primer, nije objavljena
            reklama. Vodeni žig je od besplatnog naloga.
          </p>
        </div>
      </section>
    </>
  );
}
