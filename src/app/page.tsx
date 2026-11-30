import Image from "next/image";
import Link from "next/link";
import ClientMarquee from "@/components/client-marquee";
import HeroVideo from "@/components/hero-video";
import ServiceCardGrid from "@/components/service-card-grid";
import StatCounter from "@/components/stat-counter";
import { clients, profile, services, stats } from "@/lib/site-data";

export default function Home() {
  return (
    <>
      <section className="hero">
        <HeroVideo src={profile.showreelVideo} poster={profile.showreelPoster} />
        <div className="hero__shade" />
        <div className="hero__content page-wrap">
          <p className="hero__eyebrow">
            <span className="status-dot" />
            Video produkcija i web · Beograd
          </p>
          <h1>
            {profile.name}
            <span className="hero__title-line">
              Video koji <em>prodaje.</em>
            </span>
            <span className="hero__title-line">
              Stranica koja ga pretvara u klijente.
            </span>
          </h1>
          <p className="hero__description">
            Od prve ideje do objave — stvaram video sadržaj i web iskustva koja
            pomažu biznisima da ostave pravi utisak.
          </p>
          <div className="hero__actions">
            <Link className="button button--accent" href="/portfolio">
              Pogledaj radove <span aria-hidden="true">↗</span>
            </Link>
            <Link className="button button--outline" href="/kontakt">
              Kontakt
            </Link>
            <a className="button button--outline" download href={profile.cvUrl}>
              Preuzmi CV <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero__meta">
            <span>12+ godina iza kamere</span>
            <span className="hero__meta-separator" />
            <span>30.000+ sati snimanja</span>
            <span className="hero__meta-separator" />
            <span>4 TV kuće</span>
          </div>
        </div>
        <a className="hero__scroll" href="#usluge">
          <span className="hero__scroll-line" />
          Skroluj
        </a>
        <span className="hero__index" aria-hidden="true">
          01 / 05
        </span>
      </section>

      <ClientMarquee label="Klijenti i projekti" items={clients} />

      <section className="section services-section" id="usluge">
        <div className="page-wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Šta mogu da uradim za tebe</p>
              <h2>
                Sadržaj koji radi.
                <br />
                <span className="text-muted">Od kamere do klika.</span>
              </h2>
            </div>
            <Link className="text-link" href="/usluge">
              Sve usluge <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <ServiceCardGrid services={services} />
        </div>
      </section>

      <section className="intro-band">
        <div className="page-wrap intro-band__inner">
          <p className="eyebrow">Jedan partner. Ceo proces.</p>
          <p className="intro-band__statement">
            Dobra priča zaslužuje da bude <span>viđena.</span> A dobar sajt da
            je pretvori u <span>akciju.</span>
          </p>
          <Link className="button button--accent" href="/kontakt">
            Ispričaj mi o svom projektu <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section className="section about-teaser">
        <div className="page-wrap about-teaser__grid">
          <div className="about-teaser__visual">
            <Image
              src={profile.behindTheScenes}
              alt="Dva čamca na Adi Ciganliji snimljena dronom"
              fill
              sizes="(max-width: 760px) 100vw, 48vw"
            />
            <span className="image-caption">Snimak dronom · Ada Ciganlija</span>
          </div>
          <div className="about-teaser__copy">
            <p className="eyebrow">Iza kamere</p>
            <h2>
              Televizijski standard.
              <br />
              <span className="text-muted">Preduzetnički pristup.</span>
            </h2>
            <p>
              Više od 12 godina i preko 30.000 sati snimanja u četiri
              televizijske kuće: informativni, dokumentarni i sportski program,
              uključenja uživo iz zemlje i inostranstva. Danas to iskustvo
              donosim brendovima, salonima i lokalnim biznisima kojima treba
              sadržaj sa svrhom.
            </p>
            <div className="stats" aria-label="Iskustvo u brojkama">
              {stats.map((stat) => (
                <StatCounter key={stat.label} {...stat} />
              ))}
            </div>
            <Link className="text-link" href="/o-meni">
              Upoznaj me <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
