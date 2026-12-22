import type { Lang } from "@/lib/i18n";

/**
 * Kratke priče o projektima: zadatak, šta sam uradio, rezultat.
 * Brojke (posete, pozivi, upiti) dodaj u `result` tek kad ih imaš iz
 * Cloudflare analitike, Google Analytics-a ili Meta reklama.
 */
type CaseStudy = {
  client: string;
  kind: string;
  href: string;
  task: string;
  done: string;
  result: string;
};

const studies: Record<Lang, CaseStudy[]> = {
  sr: [
    {
      client: "R-TRANS Surčin",
      kind: "Sajt firme",
      href: "https://rtrans.rs",
      task: "Firmi za prevoz robe sa carinskog terminala u Surčinu trebao je sajt preko kog domaći i strani klijenti brzo stižu do telefona.",
      done: "Napravio sam ceo sajt: tekst, dizajn, srpsku i englesku verziju, poziv, WhatsApp i Viber jednim klikom. Kupio sam i povezao domen rtrans.rs, postavio hosting na Cloudflare-u i praćenje poseta.",
      result: "Sajt je uživo na rtrans.rs, a firma ga je odobrila pre objave. Ja ga održavam i pratim posete.",
    },
    {
      client: "Lacroma Beauty",
      kind: "Landing stranica i Reels",
      href: "https://lacroma-beauty.netlify.app",
      task: "Salonu za trajnu šminku obrva na Vračaru trebalo je mesto gde klijentkinje vide usluge i cene i odmah zakažu termin, uz sadržaj za Instagram.",
      done: "Napravio sam landing stranicu sa uslugama, cenama, galerijom i zakazivanjem, i povezao Google Analytics i Meta piksel. U salonu snimam edukacije za Reels.",
      result: "Stranica je uživo, a klikovi na zakazivanje se mere preko Google Analytics-a i Meta piksela.",
    },
  ],
  en: [
    {
      client: "R-TRANS Surčin",
      kind: "Company website",
      href: "https://rtrans.rs",
      task: "A goods transport company at the customs terminal in Surčin needed a website that gets local and foreign clients to a phone call fast.",
      done: "I built the whole site: copy, design, Serbian and English versions, and one-tap call, WhatsApp and Viber. I bought and connected the rtrans.rs domain, set up hosting on Cloudflare and visitor tracking.",
      result: "The site is live at rtrans.rs, and the company approved it before launch. I maintain it and track the visits.",
    },
    {
      client: "Lacroma Beauty",
      kind: "Landing page and Reels",
      href: "https://lacroma-beauty.netlify.app",
      task: "A permanent brow makeup salon in Belgrade needed a place where clients see services and prices and book right away, plus content for Instagram.",
      done: "I built a landing page with services, prices, a gallery and booking, and connected Google Analytics and the Meta pixel. I film the salon's training sessions for Reels.",
      result: "The page is live, and booking clicks are measured with Google Analytics and the Meta pixel.",
    },
  ],
};

const labels = {
  sr: {
    eyebrow: "Rezultati",
    title: "Šta je bio zadatak i šta sam uradio",
    task: "Zadatak",
    done: "Šta sam uradio",
    result: "Rezultat",
    open: "Otvori sajt",
  },
  en: {
    eyebrow: "Results",
    title: "The task, and what I did",
    task: "The task",
    done: "What I did",
    result: "Result",
    open: "Open the site",
  },
};

export default function CaseStudies({ lang }: { lang: Lang }) {
  const t = labels[lang];
  return (
    <section className="case-studies" aria-labelledby="rezultati">
      <p className="eyebrow">{t.eyebrow}</p>
      <h2 className="case-studies__title" id="rezultati">
        {t.title}
      </h2>
      <div className="case-studies__grid">
        {studies[lang].map((study) => (
          <article className="case-study" key={study.client}>
            <p className="case-study__kind">{study.kind}</p>
            <h3>{study.client}</h3>
            <dl>
              <dt>{t.task}</dt>
              <dd>{study.task}</dd>
              <dt>{t.done}</dt>
              <dd>{study.done}</dd>
              <dt>{t.result}</dt>
              <dd>{study.result}</dd>
            </dl>
            <a
              className="text-link"
              href={study.href}
              rel="noreferrer"
              target="_blank"
            >
              {t.open} <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
