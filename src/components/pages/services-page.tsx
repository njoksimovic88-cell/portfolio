import Link from "next/link";
import { localePath, type Lang } from "@/lib/i18n";
import { content } from "@/lib/site-data";

export const servicesMeta = {
  sr: {
    title: "Usluge | Snimanje, dron, Reels i landing stranice",
    shareTitle: "Usluge — Nemanja Joksimović",
    description:
      "Usluge video produkcije, snimanja dronom, kratkih formata i izrade kompletnih sajtova za biznise — od dizajna do domena, hostinga i analitike.",
  },
  en: {
    title: "Services | Filming, drone, Reels and landing pages",
    shareTitle: "Services — Nemanja Joksimović",
    description:
      "Video production, drone filming, short formats and complete websites for businesses, from design to domain, hosting and analytics.",
  },
};

const copy = {
  sr: {
    eyebrow: "Kreativa koja podržava biznis",
    title: "Usluge",
    intro:
      "Povezujem video produkciju i web u jednu jasnu priču — od prvog kadra do stranice koja posetioca vodi ka sledećem koraku.",
    seeCategory: "Pogledaj kategoriju",
    packageEyebrow: "Za brendove koji žele ceo paket",
    packageTitle: (
      <>
        Video +<br />
        landing stranica.
      </>
    ),
    packageText:
      "Jedna usklađena celina: video privuče pažnju, a landing stranica predstavi ponudu i olakša klijentu da pošalje upit. Obim i cenu dogovaramo prema cilju, materijalu i potrebama projekta.",
    packageCta: "Dogovorimo projekat",
    packageLabel: "Šta paket može da obuhvati",
    packageItems: [
      "Razgovor o cilju i publici",
      "Plan snimanja i video sadržaj",
      "Sajt ili landing stranica — tekst, dizajn, izrada, domen, hosting i objava",
      "Google Analytics i Meta piksel (pozivi, zakazivanja, Instagram), uz održavanje posle objave",
      "Meta Ads kampanja, po dogovoru",
    ],
  },
  en: {
    eyebrow: "Creative work that supports business",
    title: "Services",
    intro:
      "I bring video production and web together into one clear story, from the first shot to a page that leads the visitor to the next step.",
    seeCategory: "See this category",
    packageEyebrow: "For brands that want the full package",
    packageTitle: (
      <>
        Video +<br />
        landing page.
      </>
    ),
    packageText:
      "One consistent whole: the video gets attention, and the landing page presents the offer and makes it easy for the client to send an enquiry. We agree on scope and price based on the goal, the material and the needs of the project.",
    packageCta: "Let's plan your project",
    packageLabel: "What the package can include",
    packageItems: [
      "A conversation about goals and audience",
      "A filming plan and video content",
      "A website or landing page: copy, design, build, domain, hosting and launch",
      "Google Analytics and the Meta pixel (calls, bookings, Instagram), with maintenance after launch",
      "A Meta Ads campaign, on request",
    ],
  },
};

export default function ServicesPage({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const { services } = content[lang];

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
      <section className="section">
        <div className="page-wrap">
          <div className="services-list">
            {services.map((service, index) => (
              <article className="service-detail" key={service.category}>
                <div className="service-detail__top">
                  <span className="service-detail__index">
                    0{index + 1} / 04
                  </span>
                  <span
                    aria-hidden="true"
                    className="service-detail__symbol"
                  >
                    {service.symbol}
                  </span>
                </div>
                <h2>{service.title}</h2>
                <p>{service.description}</p>
                <Link
                  className="service-detail__link"
                  href={localePath(lang, `/portfolio#${service.category}`)}
                >
                  {t.seeCategory} <span aria-hidden="true">↗</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section intro-band">
        <div className="page-wrap package-section">
          <div>
            <p className="eyebrow">{t.packageEyebrow}</p>
            <h2>{t.packageTitle}</h2>
            <p className="package-section__copy">{t.packageText}</p>
            <Link className="button button--accent" href={localePath(lang, "/kontakt")}>
              {t.packageCta} <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="package-list" aria-label={t.packageLabel}>
            {t.packageItems.map((item, index) => (
              <div className="package-list__item" key={item}>
                <span aria-hidden="true">0{index + 1}</span> {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
