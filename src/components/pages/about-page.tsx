import Image from "next/image";
import Link from "next/link";
import { localePath, type Lang } from "@/lib/i18n";
import { profile } from "@/lib/site-data";

export const aboutMeta = {
  sr: {
    title: "O meni | Snimatelj i dron operater",
    shareTitle: "O meni — Nemanja Joksimović",
    description:
      "Upoznaj snimatelja i dron operatera sa više od 13 godina i 30.000+ sati snimanja na televiziji, koji pravi i kompletne sajtove — od dizajna do domena i analitike.",
  },
  en: {
    title: "About | Videographer and drone operator",
    shareTitle: "About — Nemanja Joksimović",
    description:
      "Meet a videographer and drone operator with more than 13 years and 30,000+ hours of filming for television, who also builds complete websites, from design to domain and analytics.",
  },
};

const copy = {
  sr: {
    eyebrow: "Iskustvo sa terena. Fokus na rezultat.",
    title: "Iza kamere",
    photoAlt: `${profile.name}, snimatelj i dron operater, ispred Ajfelove kule u Parizu`,
    photoCaption: "Pariz · snimanje u inostranstvu",
    about: "O meni",
    p1: (
      <>
        Ja sam <strong>{profile.name}</strong> — snimatelj i dron operater sa
        više od 13 godina i preko 30.000 sati snimanja u televizijskoj
        produkciji. Radio sam informativni, dokumentarni i sportski program,
        uključujući uključenja uživo iz zemlje i inostranstva. Tamo sam naučio
        da brzo pronađem priču i uhvatim kadar koji prenosi suštinu.
      </>
    ),
    p2: "Danas to iskustvo koristim da pomognem firmama, salonima i lokalnim biznisima da se predstave jasno i profesionalno — kroz video, kratke formate i sajtove napravljene oko njihove ponude. Radim i podkaste: postavku i snimanje sa više kamera, ton i montažu duge forme.",
    p4: "Dostupan sam za rad od kuće i projekte na daljinu, za klijente iz Srbije i inostranstva.",
    p3: "Sajt radim od početka do kraja, pa klijent ne mora da brine ni o čemu tehničkom: tekst i dizajn, izrada mobilno prilagođene stranice, kupovina i povezivanje domena, hosting i objava, Google Analytics, Meta piksel i Cloudflare analitika, osnovni SEO i održavanje posle objave.",
    cv: "Preuzmi CV (PDF) ↓",
    experienceLabel: "Televizijsko iskustvo",
    experience: [
      ["13+ godina", "iza kamere"],
      ["30.000+ sati", "snimanja"],
      ["TV iskustvo", "informativa, dokumentarni, sport"],
    ],
    skillsTitle: "Veštine",
    skills: [
      "WordPress",
      "SEO",
      "Snimanje",
      "Dron",
      "Vertikalni video",
      "Montaža",
      "Izrada sajtova i landing stranica",
      "Domen i hosting",
      "Održavanje sajta",
      "Meta Ads",
      "Google Analytics",
      "Meta piksel",
    ],
    toolsTitle: "Alati",
    tools: [
      "VS Code",
      "GitHub",
      "Cloudflare",
      "Netlify",
      "Canva",
      "Photoshop",
      "CapCut",
      "Runway",
      "OpenArt",
      "HeyGen",
      "ElevenLabs",
      "ChatGPT",
      "Claude",
      "Gemini",
    ],
    gearTitle: "Oprema",
    gear: ["Video kamera", "Dron", "Audio oprema"],
    bandEyebrow: "Imaš ideju?",
    bandStatement: (
      <>
        Hajde da napravimo nešto što će ljudi <span>zapamtiti.</span>
      </>
    ),
    bandCta: "Razgovarajmo",
  },
  en: {
    eyebrow: "Experience from the field. Focus on results.",
    title: "Behind the camera",
    photoAlt: `${profile.name}, videographer and drone operator, in front of the Eiffel Tower in Paris`,
    photoCaption: "Paris · filming abroad",
    about: "About me",
    p1: (
      <>
        I&apos;m <strong>{profile.name}</strong>, a videographer and drone
        operator with more than 13 years and over 30,000 hours of filming in
        television production. I have worked on news, documentary and sports
        programmes, including live broadcasts from Serbia and abroad. That is
        where I learned to find the story fast and capture the shot that says
        what matters.
      </>
    ),
    p2: "Today I use that experience to help companies, salons and local businesses present themselves clearly and professionally, through video, short formats and websites built around what they offer. I also produce podcasts: multi-camera setup and filming, sound and long-form editing.",
    p4: "I'm available for remote work and projects with clients anywhere, from Belgrade, Serbia (CET time zone).",
    p3: "I build websites from start to finish, so the client doesn't have to worry about anything technical: copy and design, a mobile-friendly build, buying and connecting the domain, hosting and launch, Google Analytics, the Meta pixel and Cloudflare analytics, basic SEO and maintenance after launch.",
    cv: "Download CV (PDF, in Serbian) ↓",
    experienceLabel: "Television experience",
    experience: [
      ["13+ years", "behind the camera"],
      ["30,000+ hours", "of filming"],
      ["TV experience", "news, documentary, sport"],
    ],
    skillsTitle: "Skills",
    skills: [
      "WordPress",
      "SEO",
      "Filming",
      "Drone",
      "Vertical video",
      "Video editing",
      "Websites and landing pages",
      "Domain and hosting",
      "Website maintenance",
      "Meta Ads",
      "Google Analytics",
      "Meta pixel",
    ],
    toolsTitle: "Tools",
    tools: [
      "VS Code",
      "GitHub",
      "Cloudflare",
      "Netlify",
      "Canva",
      "Photoshop",
      "CapCut",
      "Runway",
      "OpenArt",
      "HeyGen",
      "ElevenLabs",
      "ChatGPT",
      "Claude",
      "Gemini",
    ],
    gearTitle: "Equipment",
    gear: ["Video camera", "Drone", "Audio equipment"],
    bandEyebrow: "Have an idea?",
    bandStatement: (
      <>
        Let&apos;s make something people will <span>remember.</span>
      </>
    ),
    bandCta: "Let's talk",
  },
};

export default function AboutPage({ lang }: { lang: Lang }) {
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
        </div>
      </section>
      <section className="section">
        <div className="page-wrap about-layout">
          <div className="about-photo">
            <Image
              src={profile.portrait}
              alt={t.photoAlt}
              fill
              priority
              sizes="(max-width: 760px) 100vw, 42vw"
            />
            <span className="image-caption">{t.photoCaption}</span>
          </div>
          <div className="about-copy">
            <p className="eyebrow">{t.about}</p>
            <p>{t.p1}</p>
            <p>{t.p2}</p>
            <p>{t.p3}</p>
            <p>
              <strong>{t.p4}</strong>
            </p>
            <p>
              <a download href={profile.cvUrl}>
                {t.cv}
              </a>
            </p>
            <div aria-label={t.experienceLabel} className="experience-list">
              {t.experience.map(([value, label]) => (
                <div className="experience-list__item" key={value}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
            <div className="skill-groups">
              <div className="skill-group">
                <h2>{t.skillsTitle}</h2>
                <div className="skill-tags">
                  {t.skills.map((skill) => (
                    <span className="skill-tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="skill-group">
                <h2>{t.toolsTitle}</h2>
                <div className="skill-tags">
                  {t.tools.map((tool) => (
                    <span className="skill-tag" key={tool}>
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
              <div className="skill-group">
                <h2>{t.gearTitle}</h2>
                <div className="skill-tags">
                  {t.gear.map((item) => (
                    <span className="skill-tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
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
    </>
  );
}
