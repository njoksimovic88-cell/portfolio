import { pageMetadata } from "@/lib/seo";
import ContactForm from "@/components/contact-form";
import { profile } from "@/lib/site-data";

export const metadata = pageMetadata({
  title: "Kontakt | Započnimo projekat",
  shareTitle: "Kontakt — Nemanja Joksimović",
  description:
    "Pošalji upit za video produkciju, snimanje dronom, Reels ili landing stranicu.",
  path: "/kontakt",
});

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-wrap page-heading">
          <p className="eyebrow">Sledeći korak je jednostavan</p>
          <h1>
            Kontakt<span className="text-muted">.</span>
          </h1>
          <p className="page-heading__description">
            Opiši mi šta ti treba — video, dron, sadržaj za mreže ili kompletna
            landing stranica. Javiću ti se da dogovorimo detalje.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="page-wrap contact-layout">
          <div className="contact-intro">
            <p className="eyebrow">Otvoren sam za nove projekte</p>
            <h2>
              Hajde da
              <br />
              počnemo.
            </h2>
            <p>
              Popuni formular ili mi se javi direktno. Kratak opis projekta je
              sasvim dovoljan za početak.
            </p>
            <div className="contact-details">
              <a href={profile.phoneHref}>{profile.phone}</a>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <span>Beograd</span>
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
                Preuzmi CV (PDF) <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
