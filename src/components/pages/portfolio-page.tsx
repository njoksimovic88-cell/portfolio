import Link from "next/link";
import CaseStudies from "@/components/case-studies";
import PortfolioGrid from "@/components/portfolio-grid";
import { localePath, type Lang } from "@/lib/i18n";
import { content } from "@/lib/site-data";

export const portfolioMeta = {
  sr: {
    title: "Portfolio | Video, dron, Reels i web",
    shareTitle: "Portfolio — Nemanja Joksimović",
    description:
      "Pogledaj primere video produkcije, snimanja dronom, Reels sadržaja i landing stranica.",
  },
  en: {
    title: "Portfolio | Video, drone, Reels and web",
    shareTitle: "Portfolio — Nemanja Joksimović",
    description:
      "See examples of video production, drone filming, Reels content and landing pages.",
  },
};

const copy = {
  sr: {
    eyebrow: "Od prve klape do poslednjeg klika",
    title: "Radovi",
    intro:
      "Video, snimci iz vazduha, kratki formati i web prezentacije. Izaberi kategoriju i pogledaj šta sve može da stane u dobru priču.",
    note: "Snimci sa Google Drive-a i landing stranice otvaraju se u novom tabu.",
    cta: "Imaš projekat na umu?",
  },
  en: {
    eyebrow: "From the first clapper to the last click",
    title: "Work",
    intro:
      "Video, aerial footage, short formats and websites. Pick a category and see how much fits into a good story.",
    note: "Videos on Google Drive and landing pages open in a new tab.",
    cta: "Have a project in mind?",
  },
};

export default function PortfolioPage({ lang }: { lang: Lang }) {
  const t = copy[lang];

  return (
    <>
      <section className="page-hero">
        <div className="page-wrap page-heading">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>
            {t.title}
            <span className="text-muted">.</span>
          </h1>
          <p className="page-heading__description">{t.intro}</p>
        </div>
      </section>
      <section className="section portfolio-section">
        <div className="page-wrap">
          <CaseStudies lang={lang} />
          <PortfolioGrid lang={lang} works={content[lang].portfolioWorks} />
          <p className="work-note">{t.note}</p>
          <Link className="text-link" href={localePath(lang, "/kontakt")}>
            {t.cta} <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </>
  );
}
