import Link from "next/link";
import PortfolioGrid from "@/components/portfolio-grid";
import { portfolioWorks } from "@/lib/site-data";

export const metadata = {
  title: "Portfolio | Video, dron, Reels i web",
  description:
    "Pogledaj primere video produkcije, snimanja dronom, Reels sadržaja i landing stranica.",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-wrap page-heading">
          <p className="eyebrow">Od prve klape do poslednjeg klika</p>
          <h1>
            Radovi<span className="text-muted">.</span>
          </h1>
          <p className="page-heading__description">
            Video, snimci iz vazduha, kratki formati i web prezentacije. Izaberi
            kategoriju i pogledaj šta sve može da stane u dobru priču.
          </p>
        </div>
      </section>
      <section className="section portfolio-section">
        <div className="page-wrap">
          <PortfolioGrid works={portfolioWorks} />
          <p className="work-note">
            Kartice i vizuali na ovoj stranici su privremeni demonstracioni
            primeri — zameni ih svojim projektima, fotografijama i video
            snimcima pre objave sajta.
          </p>
          <Link className="text-link" href="/kontakt">
            Imaš projekat na umu? <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </>
  );
}
