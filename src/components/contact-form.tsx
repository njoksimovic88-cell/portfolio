"use client";

import { useState, type FormEvent } from "react";
import type { Lang } from "@/lib/i18n";
import { profile } from "@/lib/site-data";

type Status = "idle" | "sending" | "sent" | "error";

const labels = {
  sr: {
    fillIn: "Popuni ime, email i poruku pre slanja.",
    notConnected: "Poruka nije poslata — forma još nije povezana sa mejlom.",
    timeout:
      "Poruka nije poslata — servis ne odgovara. Pokušaj ponovo za minut, ili mi piši direktno.",
    failed:
      "Poruka nije poslata. Proveri internet i pokušaj ponovo, ili mi piši direktno.",
    sentTitle: "Poruka je poslata",
    thanks: "Hvala! Javiću ti se u najkraćem roku, obično istog dana.",
    again: "Pošalji novu poruku",
    name: "Ime",
    namePh: "Kako se zoveš?",
    email: "Email",
    emailPh: "ime@firma.rs",
    phone: "Telefon",
    message: "Poruka",
    messagePh: "Reci mi ukratko šta ti je potrebno.",
    honey: "Ne popunjavaj",
    sending: "Šaljem…",
    send: "Pošalji upit",
    viaEmail: "Pošalji mejlom",
    orCall: "ili pozovi",
    hint: "Poruka stiže direktno na moj mejl. Odgovaram obično istog dana.",
  },
  en: {
    fillIn: "Please fill in your name, email and message before sending.",
    notConnected: "The message was not sent. The form is not connected to email yet.",
    timeout:
      "The message was not sent because the service is not responding. Try again in a minute, or write to me directly.",
    failed:
      "The message was not sent. Check your connection and try again, or write to me directly.",
    sentTitle: "Message sent",
    thanks: "Thank you! I'll get back to you soon, usually the same day.",
    again: "Send another message",
    name: "Name",
    namePh: "What's your name?",
    email: "Email",
    emailPh: "name@company.com",
    phone: "Phone",
    message: "Message",
    messagePh: "Tell me briefly what you need.",
    honey: "Do not fill in",
    sending: "Sending…",
    send: "Send enquiry",
    viaEmail: "Send by email",
    orCall: "or call",
    hint: "Your message comes straight to my email. I usually reply the same day.",
  },
};

export default function ContactForm({ lang = "sr" }: { lang?: Lang }) {
  const t = labels[lang];
  const [status, setStatus] = useState<Status>("idle");
  const [notice, setNotice] = useState("");
  const [mailtoHref, setMailtoHref] = useState(`mailto:${profile.email}`);

  async function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const honey = String(formData.get("_honey") ?? "");

    if (!name || !email || !message) {
      setStatus("error");
      setNotice(t.fillIn);
      return;
    }

    // Botovi popune skriveno polje — tiho glumimo uspeh.
    if (honey) {
      setStatus("sent");
      setNotice("");
      form.reset();
      return;
    }

    const subject = `Upit za saradnju${lang === "en" ? " (EN)" : ""} — ${name}`;
    setMailtoHref(
      `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        `Ime: ${name}\nEmail: ${email}\nTelefon: ${phone || "Nije naveden"}\n\nPoruka:\n${message}`,
      )}`,
    );

    if (!profile.contactAccessKey) {
      setStatus("error");
      setNotice(t.notConnected);
      return;
    }

    setStatus("sending");
    setNotice("");

    // Ne čekamo servis večno: posle 15 s prekidamo i nudimo mejl/telefon.
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(profile.contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: profile.contactAccessKey,
          subject,
          from_name: "Portfolio sajt",
          replyto: email,
          Ime: name,
          Email: email,
          Telefon: phone || "Nije naveden",
          Jezik: lang === "en" ? "engleski (EN)" : "srpski (SR)",
          Poruka: message,
        }),
      });
      const data = (await response.json().catch(() => null)) as
        | { success?: boolean; message?: string }
        | null;
      if (!response.ok || data?.success !== true) {
        throw new Error(data?.message ?? `HTTP ${response.status}`);
      }

      setStatus("sent");
      form.reset();
    } catch (error) {
      console.error("Kontakt forma:", error);
      setStatus("error");
      setNotice(
        controller.signal.aborted
          ? t.timeout
          : t.failed,
      );
    } finally {
      window.clearTimeout(timeout);
    }
  }

  if (status === "sent") {
    return (
      <div className="contact-form contact-form--sent" role="status">
        <p className="eyebrow">{t.sentTitle}</p>
        <p className="contact-form__thanks">
          {t.thanks}
        </p>
        <button
          className="button button--outline"
          type="button"
          onClick={() => setStatus("idle")}
        >
          {t.again}
        </button>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form
      aria-busy={sending}
      className="contact-form"
      id="kontakt-forma"
      onSubmit={submitForm}
    >
      <div className="form-field">
        <label htmlFor="contact-name">{t.name}</label>
        <input
          autoComplete="name"
          disabled={sending}
          id="contact-name"
          name="name"
          placeholder={t.namePh}
          required
        />
      </div>
      <div className="form-field">
        <label htmlFor="contact-email">{t.email}</label>
        <input
          autoComplete="email"
          disabled={sending}
          id="contact-email"
          name="email"
          placeholder={t.emailPh}
          required
          type="email"
        />
      </div>
      <div className="form-field">
        <label htmlFor="contact-phone">{t.phone}</label>
        <input
          autoComplete="tel"
          disabled={sending}
          id="contact-phone"
          name="phone"
          placeholder="+381 ..."
          type="tel"
        />
      </div>
      <div className="form-field">
        <label htmlFor="contact-message">{t.message}</label>
        <textarea
          disabled={sending}
          id="contact-message"
          name="message"
          placeholder={t.messagePh}
          required
          rows={4}
        />
      </div>
      {/* Zamka za botove — ljudi je ne vide */}
      <div aria-hidden="true" className="form-honeypot">
        <label htmlFor="contact-honey">{t.honey}</label>
        <input autoComplete="off" id="contact-honey" name="_honey" tabIndex={-1} />
      </div>
      <button className="button button--accent" disabled={sending} type="submit">
        {sending ? (
          <>
            <span aria-hidden="true" className="button__spinner" /> {t.sending}
          </>
        ) : (
          <>
            {t.send} <span aria-hidden="true">↗</span>
          </>
        )}
      </button>
      <p aria-live="polite" className={status === "error" ? "form-hint form-hint--error" : "form-hint"}>
        {status === "error" ? (
          <>
            {notice}{" "}
            {notice !== t.fillIn ? (
              <>
                <a href={mailtoHref}>{t.viaEmail}</a> {t.orCall}{" "}
                <a href={profile.phoneHref}>{profile.phone}</a>.
              </>
            ) : null}
          </>
        ) : (
          t.hint
        )}
      </p>
    </form>
  );
}
