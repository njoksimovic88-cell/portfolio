import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import HeroVideo from "@/components/hero-video";
import ServiceCardGrid from "@/components/service-card-grid";
import StatCounter from "@/components/stat-counter";
import { localePath, type Lang } from "@/lib/i18n";
import { content, profile } from "@/lib/site-data";

export const homeMeta = {
  sr: {
    title: `Video produkcija, dron i web | ${profile.name}`,
    shareTitle: `${profile.name} — video produkcija, dron i web`,
    description:
      "Video sadržaj i kompletni sajtovi za firme, salone i lokalne biznise — od dizajna do domena i analitike. Više od 13 godina i 30.000+ sati snimanja u televizijskoj produkciji.",
  },
  en: {
    title: `Video production, drone and web | ${profile.name}`,
    shareTitle: `${profile.name} — video production, drone and web`,
    description:
      "Video content and complete websites for companies, salons and local businesses, from design to domain and analytics. More than 13 years and 30,000+ hours of filming in television production.",
  },
};

const copy = {
  sr: {
    eyebrow: "Video produkcija i web · Beograd",
    headline: (
      <>
        Video i sajt koji donose <em>klijente.</em>
      </>
    ),
    skillsLabel: "Šta radim",
    skills: [
      "Snimatelj",
      "Dron operater",
      "AI Filmmaker",
      "Reels i vertikalni video",
      "Montaža",
      "WordPress",
      "Web dizajn i landing stranice",
      "SEO",
      "Meta Ads",
      "Google Analytics i Meta piksel",
    ],
    seeWork: "Pogledaj radove",
    contact: "Kontakt",
    cv: "Preuzmi CV",
    meta: [
      "13+ godina iza kamere",
      "30.000+ sati snimanja",
      "TV iskustvo",
      "Dostupan za rad na daljinu",
    ],
    scroll: "Skroluj",
    reelEyebrow: "Showreel",
    reelTitle: "Najbolji kadrovi na jednom mestu.",
    reelLabel: "Showreel Nemanje Joksimovića",
    noVideo: "Vaš pregledač ne podržava reprodukciju ovog video snimka.",
    servicesEyebrow: "Šta mogu da uradim za tebe",
    servicesTitle: "Sadržaj koji radi.",
    servicesSub: "Od kamere do klika.",
    allServices: "Sve usluge",
    bandEyebrow: "Jedan partner. Ceo proces.",
    bandStatement: (
      <>
        Dobra priča zaslužuje da bude <span>viđena.</span> A dobar sajt da je
        pretvori u <span>akciju.</span>
      </>
    ),
    bandCta: "Ispričaj mi o svom projektu",
    photoAlt: "Dva čamca na Adi Ciganliji snimljena dronom",
    photoCaption: "Snimak dronom · Ada Ciganlija",
    aboutEyebrow: "Iza kamere",
    aboutTitle: "Televizijski standard.",
    aboutSub: "Preduzetnički pristup.",
    aboutText:
      "Više od 13 godina i preko 30.000 sati snimanja u televizijskoj produkciji: informativni, dokumentarni i sportski program, uključenja uživo iz zemlje i inostranstva. Danas to iskustvo donosim brendovima, salonima i lokalnim biznisima kojima treba sadržaj sa svrhom — i sajt koji taj sadržaj pretvara u upite.",
    statsLabel: "Iskustvo u brojkama",
    meet: "Upoznaj me",
    locale: "sr-RS",
  },
  en: {
    eyebrow: "Video production and web · Belgrade",
    headline: (
      <>
        Video and websites that bring <em>clients.</em>
      </>
    ),
    skillsLabel: "What I do",
    skills: [
      "Videographer",
      "Drone operator",
      "AI Filmmaker",
      "Reels and vertical video",
      "Video editing",
      "WordPress",
      "Web design and landing pages",
      "SEO",
      "Meta Ads",
      "Google Analytics and Meta pixel",
    ],
    seeWork: "See my work",
    contact: "Contact",
    cv: "Download CV",
    meta: [
      "13+ years behind the camera",
      "30,000+ hours of filming",
      "TV experience",
      "Available for remote work",
    ],
    scroll: "Scroll",
    reelEyebrow: "Showreel",
    reelTitle: "My best shots in one place.",
    reelLabel: "Nemanja Joksimović showreel",
    noVideo: "Your browser does not support playing this video.",
    servicesEyebrow: "What I can do for you",
    servicesTitle: "Content that works.",
    servicesSub: "From camera to click.",
    allServices: "All services",
    bandEyebrow: "One partner. The whole process.",
    bandStatement: (
      <>
        A good story deserves to be <span>seen.</span> And a good website turns
        it into <span>action.</span>
      </>
    ),
    bandCta: "Tell me about your project",
    photoAlt: "Two boats at Ada Ciganlija filmed by drone",
    photoCaption: "Drone shot · Ada Ciganlija",
    aboutEyebrow: "Behind the camera",
    aboutTitle: "Television standard.",
    aboutSub: "Entrepreneurial approach.",
    aboutText:
      "More than 13 years and over 30,000 hours of filming in television production: news, documentary and sports programmes, and live broadcasts from Serbia and abroad. Today I bring that experience to brands, salons and local businesses that need content with a purpose, and a website that turns that content into enquiries.",
    statsLabel: "Experience in numbers",
    meet: "Get to know me",
    locale: "en-US",
  },
};

export default function HomePage({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const { services, stats } = content[lang];

  return (
    <>
      <section className="hero">
        <HeroVideo
          lang={lang}
          poster={profile.showreelPoster}
          src={profile.showreelVideo}
        />
        <div className="hero__shade" />
        <div className="hero__content page-wrap">
          <p className="hero__eyebrow">
            <span className="status-dot" />
            {t.eyebrow}
          </p>
          <h1>
            {profile.name}
            <span className="hero__title-line hero__title-line--main">
              {t.headline}
            </span>
          </h1>
          <ul aria-label={t.skillsLabel} className="hero__skills">
            {t.skills.map((skill) => (
              <li className="hero__skill" key={skill}>
                {skill}
              </li>
            ))}
          </ul>
          <div className="hero__actions">
            <Link className="button button--accent" href={localePath(lang, "/portfolio")}>
              {t.seeWork} <span aria-hidden="true">↗</span>
            </Link>
            <Link className="button button--outline" href={localePath(lang, "/kontakt")}>
              {t.contact}
            </Link>
            <a className="button button--outline" download href={profile.cvUrl}>
              {t.cv} <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero__meta">
            {t.meta.map((item, index) => (
              <Fragment key={item}>
                {index > 0 ? <span className="hero__meta-separator" /> : null}
                <span>{item}</span>
              </Fragment>
            ))}
          </div>
        </div>
        <a className="hero__scroll" href="#showreel">
          <span className="hero__scroll-line" />
          {t.scroll}
        </a>
        <span className="hero__index" aria-hidden="true">
          01 / 05
        </span>
      </section>

      <section className="section showreel-section" id="showreel">
        <div className="page-wrap">
          <p className="eyebrow">{t.reelEyebrow}</p>
          <h2 className="showreel-section__title">{t.reelTitle}</h2>
          <video
            aria-label={t.reelLabel}
            className="project-video showreel-section__video"
            controls
            playsInline
            poster={profile.showreelFullPoster}
            preload="none"
          >
            <source src={profile.showreelFullVideo} type="video/mp4" />
            {t.noVideo}
          </video>
        </div>
      </section>

      <section className="section services-section" id="usluge">
        <div className="page-wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t.servicesEyebrow}</p>
              <h2>
                {t.servicesTitle}
                <br />
                <span className="text-muted">{t.servicesSub}</span>
              </h2>
            </div>
            <Link className="text-link" href={localePath(lang, "/usluge")}>
              {t.allServices} <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <ServiceCardGrid lang={lang} services={services} />
        </div>
      </section>

      <section className="intro-band">
        <div className="page-wrap intro-band__inner">
          <p className="eyebrow">{t.bandEyebrow}</p>
          <p className="intro-band__statement">{t.bandStatement}</p>
          <Link className="button button--accent" href={localePath(lang, "/kontakt")}>
            {t.bandCta} <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section className="section about-teaser">
        <div className="page-wrap about-teaser__grid">
          <div className="about-teaser__visual">
            <Image
              src={profile.behindTheScenes}
              alt={t.photoAlt}
              fill
              sizes="(max-width: 760px) 100vw, 48vw"
            />
            <span className="image-caption">{t.photoCaption}</span>
          </div>
          <div className="about-teaser__copy">
            <p className="eyebrow">{t.aboutEyebrow}</p>
            <h2>
              {t.aboutTitle}
              <br />
              <span className="text-muted">{t.aboutSub}</span>
            </h2>
            <p>{t.aboutText}</p>
            <div className="stats" aria-label={t.statsLabel}>
              {stats.map((stat) => (
                <StatCounter key={stat.label} locale={t.locale} {...stat} />
              ))}
            </div>
            <Link className="text-link" href={localePath(lang, "/o-meni")}>
              {t.meet} <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
