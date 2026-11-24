"use client";

import { useState, type FormEvent } from "react";
import { profile } from "@/lib/site-data";

export default function ContactForm() {
  const [notice, setNotice] = useState("");

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setNotice("Popuni ime, email i poruku pre slanja.");
      return;
    }

    const subject = encodeURIComponent(`Upit za saradnju — ${name}`);
    const body = encodeURIComponent(
      `Ime: ${name}\nEmail: ${email}\nTelefon: ${phone || "Nije naveden"}\n\nPoruka:\n${message}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setNotice("Otvara se tvoj program za email. Pošalji poruku iz njega.");
  }

  return (
    <form className="contact-form" id="kontakt-forma" onSubmit={submitForm}>
      <div className="form-field">
        <label htmlFor="contact-name">Ime</label>
        <input
          autoComplete="name"
          id="contact-name"
          name="name"
          placeholder="Kako se zoveš?"
          required
        />
      </div>
      <div className="form-field">
        <label htmlFor="contact-email">Email</label>
        <input
          autoComplete="email"
          id="contact-email"
          name="email"
          placeholder="ime@firma.rs"
          required
          type="email"
        />
      </div>
      <div className="form-field">
        <label htmlFor="contact-phone">Telefon</label>
        <input
          autoComplete="tel"
          id="contact-phone"
          name="phone"
          placeholder="+381 ..."
          type="tel"
        />
      </div>
      <div className="form-field">
        <label htmlFor="contact-message">Poruka</label>
        <textarea
          id="contact-message"
          name="message"
          placeholder="Reci mi ukratko šta ti je potrebno."
          required
          rows={4}
        />
      </div>
      <button className="button button--accent" type="submit">
        Pošalji upit <span aria-hidden="true">↗</span>
      </button>
      <p aria-live="polite" className="form-hint">
        Forma otvara email aplikaciju na tvom uređaju. Adresu primaoca promeni
        u podešavanjima sajta pre objave.
        {notice ? <span> {notice}</span> : null}
      </p>
    </form>
  );
}
