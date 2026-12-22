import ContactForm from "@/components/contact-form";
import type { Lang } from "@/lib/i18n";
import { profile } from "@/lib/site-data";

export const contactMeta = {
  sr: {
    title: "Kontakt | Započnimo projekat",
    shareTitle: "Kontakt — Nemanja Joksimović",
    description:
      "Pošalji upit za video produkciju, snimanje dronom, Reels ili landing stranicu.",
  },
  en: {
    title: "Contact | Let's start a project",
    shareTitle: "Contact — Nemanja Joksimović",
    description:
      "Send an enquiry about video production, drone filming, Reels or a landing page.",
  },
};

const copy = {
  sr: {
    eyebrow: "Sledeći korak je jednostavan",
    title: "Kontakt",
    intro:
      "Opiši mi šta ti treba — video, dron, sadržaj za mreže ili kompletna landing stranica. Javiću ti se da dogovorimo detalje.",
    open: "Otvoren sam za nove projekte",
    heading: (
      <>
        Hajde da
        <br />
        počnemo.
      </>
    ),
    text: "Popuni formular ili mi se javi direktno. Kratak opis projekta je sasvim dovoljan za početak.",
    remote:
      "Dostupan sam za rad od kuće i projekte na daljinu, za klijente iz Srbije i inostranstva.",
    city: "Beograd",
    cv: "Preuzmi CV (PDF)",
  },
  en: {
    eyebrow: "The next step is simple",
    title: "Contact",
    intro:
      "Tell me what you need: video, drone, social media content or a complete landing page. I'll get back to you to agree on the details.",
    open: "Open to new projects",
    heading: (
      <>
        Let&apos;s
        <br />
        get started.
      </>
    ),
    text: "Fill in the form or contact me directly. A short description of your project is enough to start.",
    remote:
      "I'm available for remote work and projects with clients anywhere. Based in Belgrade, Serbia (CET).",
    city: "Belgrade, Serbia",
    cv: "Download CV (PDF, in Serbian)",
  },
};

export default function ContactPage({ lang }: { lang: Lang }) {
  const t = copy[lang];
  // Na engleskoj stranici broj ide sa pozivnim brojem Srbije.
  const phone = lang === "en" ? "+381 64 111 3523" : profile.phone;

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
        <div className="page-wrap contact-layout">
          <div className="contact-intro">
            <p className="eyebrow">{t.open}</p>
            <h2>{t.heading}</h2>
            <p>{t.text}</p>
            <p className="contact-remote">{t.remote}</p>
            <div className="contact-details">
              <a href={profile.phoneHref}>{phone}</a>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <span>{t.city}</span>
            </div>
            <div className="contact-links">
              <a
                className="contact-link"
                href={profile.whatsappUrl}
                rel="noreferrer"
                target="_blank"
              >
                WhatsApp <span aria-hidden="true">↗</span>
              </a>
              <a
                className="contact-link"
                href={profile.linkedinUrl}
                rel="noreferrer"
                target="_blank"
              >
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
              {profile.instagramUrl ? (
                <a
                  className="contact-link"
                  href={profile.instagramUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  Instagram <span aria-hidden="true">↗</span>
                </a>
              ) : null}
              <a className="contact-link" download href={profile.cvUrl}>
                {t.cv} <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <ContactForm lang={lang} />
        </div>
      </section>
    </>
  );
}
