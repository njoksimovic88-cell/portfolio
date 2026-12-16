import Image from "next/image";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { profile } from "@/lib/site-data";

export const metadata = pageMetadata({
  title: "O meni | Snimatelj i dron operater",
  shareTitle: "O meni — Nemanja Joksimović",
  description:
    "Upoznaj snimatelja i dron operatera sa više od 13 godina i 30.000+ sati snimanja na televiziji, koji pravi i kompletne sajtove — od dizajna do domena i analitike.",
  path: "/o-meni",
});

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-wrap page-heading">
          <p className="eyebrow">Iskustvo sa terena. Fokus na rezultat.</p>
          <h1>
            Iza kamere<span className="text-muted">.</span>
          </h1>
        </div>
      </section>
      <section className="section">
        <div className="page-wrap about-layout">
          <div className="about-photo">
            <Image
              src={profile.portrait}
              alt={`${profile.name}, snimatelj i dron operater, ispred Ajfelove kule u Parizu`}
              fill
              priority
              sizes="(max-width: 760px) 100vw, 42vw"
            />
            <span className="image-caption">Pariz · snimanje u inostranstvu</span>
          </div>
          <div className="about-copy">
            <p className="eyebrow">O meni</p>
            <p>
              Ja sam <strong>{profile.name}</strong> — snimatelj i dron operater
              sa više od 13 godina i preko 30.000 sati snimanja u televizijskoj
              produkciji. Radio sam informativni, dokumentarni i sportski
              program, uključujući uključenja uživo iz zemlje i inostranstva.
              Tamo sam naučio da brzo pronađem priču i uhvatim kadar koji
              prenosi suštinu.
            </p>
            <p>
              Danas to iskustvo koristim da pomognem firmama, salonima i
              lokalnim biznisima da se predstave jasno i profesionalno — kroz
              video, kratke formate i sajtove napravljene oko njihove ponude.
              Radim i podkaste: postavku i snimanje sa više kamera, ton i
              montažu duge forme.
            </p>
            <p>
              Sajt radim od početka do kraja, pa klijent ne mora da brine ni o
              čemu tehničkom: tekst i dizajn, izrada mobilno prilagođene
              stranice, kupovina i povezivanje domena, hosting i objava,
              Google Analytics, Meta piksel i Cloudflare analitika, osnovni
              SEO i održavanje posle objave.
            </p>
            <p>
              <a download href={profile.cvUrl}>
                Preuzmi CV (PDF) ↓
              </a>
            </p>
            <div aria-label="Televizijsko iskustvo" className="experience-list">
              <div className="experience-list__item">
                <strong>13+ godina</strong>
                <span>iza kamere</span>
              </div>
              <div className="experience-list__item">
                <strong>30.000+ sati</strong>
                <span>snimanja</span>
              </div>
              <div className="experience-list__item">
                <strong>TV iskustvo</strong>
                <span>informativa, dokumentarni, sport</span>
              </div>
            </div>
            <div className="skill-groups">
              <div className="skill-group">
                <h2>Veštine</h2>
                <div className="skill-tags">
                  {[
                    "Snimanje",
                    "Dron",
                    "Vertikalni video",
                    "Montaža — CapCut",
                    "Photoshop",
                    "Canva",
                    "HeyGen",
                    "ElevenLabs",
                    "ChatGPT i Claude",
                    "Izrada sajtova i landing stranica",
                    "Domen i hosting",
                    "Cloudflare",
                    "Netlify",
                    "Osnovni SEO",
                    "Održavanje sajta",
                    "Meta Ads",
                    "Google Analytics",
                    "Meta piksel",
                  ].map((skill) => (
                    <span className="skill-tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="skill-group">
                <h2>Oprema</h2>
                <div className="skill-tags">
                  {["Video kamera", "Dron", "Audio oprema"].map((item) => (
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
          <p className="eyebrow">Imaš ideju?</p>
          <p className="intro-band__statement">
            Hajde da napravimo nešto što će ljudi <span>zapamtiti.</span>
          </p>
          <Link className="button button--accent" href="/kontakt">
            Razgovarajmo <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </>
  );
}
