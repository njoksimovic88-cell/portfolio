import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { services } from "@/lib/site-data";

export const metadata = pageMetadata({
  title: "Usluge | Snimanje, dron, Reels i landing stranice",
  shareTitle: "Usluge — Nemanja Joksimović",
  description:
    "Usluge video produkcije, snimanja dronom, kratkih formata i izrade kompletnih sajtova za biznise — od dizajna do domena, hostinga i analitike.",
  path: "/usluge",
});

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-wrap page-heading">
          <p className="eyebrow">Kreativa koja podržava biznis</p>
          <h1>
            Usluge<span className="text-muted">.</span>
          </h1>
          <p className="page-heading__description">
            Povezujem video produkciju i web u jednu jasnu priču — od prvog
            kadra do stranice koja posetioca vodi ka sledećem koraku.
          </p>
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
                  href={`/portfolio#${service.category}`}
                >
                  Pogledaj kategoriju <span aria-hidden="true">↗</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section intro-band">
        <div className="page-wrap package-section">
          <div>
            <p className="eyebrow">Za brendove koji žele ceo paket</p>
            <h2>
              Video +<br />
              landing stranica.
            </h2>
            <p className="package-section__copy">
              Jedna usklađena celina: video privuče pažnju, a landing stranica
              predstavi ponudu i olakša klijentu da pošalje upit. Obim i cenu
              dogovaramo prema cilju, materijalu i potrebama projekta.
            </p>
            <Link className="button button--accent" href="/kontakt">
              Dogovorimo projekat <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="package-list" aria-label="Šta paket može da obuhvati">
            <div className="package-list__item">
              <span aria-hidden="true">01</span> Razgovor o cilju i publici
            </div>
            <div className="package-list__item">
              <span aria-hidden="true">02</span> Plan snimanja i video sadržaj
            </div>
            <div className="package-list__item">
              <span aria-hidden="true">03</span> Sajt ili landing stranica —
              tekst, dizajn, izrada, domen, hosting i objava
            </div>
            <div className="package-list__item">
              <span aria-hidden="true">04</span> Google Analytics i Meta piksel
              (pozivi, zakazivanja, Instagram), uz održavanje posle objave
            </div>
            <div className="package-list__item">
              <span aria-hidden="true">05</span> Meta Ads kampanja, po
              dogovoru
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
