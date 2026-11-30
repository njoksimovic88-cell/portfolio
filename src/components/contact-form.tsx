"use client";

import { useState, type FormEvent } from "react";
import { profile } from "@/lib/site-data";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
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
      setNotice("Popuni ime, email i poruku pre slanja.");
      return;
    }

    // Botovi popune skriveno polje — tiho glumimo uspeh.
    if (honey) {
      setStatus("sent");
      setNotice("");
      form.reset();
      return;
    }

    const subject = `Upit za saradnju — ${name}`;
    setMailtoHref(
      `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        `Ime: ${name}\nEmail: ${email}\nTelefon: ${phone || "Nije naveden"}\n\nPoruka:\n${message}`,
      )}`,
    );

    setStatus("sending");
    setNotice("");

    try {
      const response = await fetch(profile.contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          Ime: name,
          Email: email,
          Telefon: phone || "Nije naveden",
          Poruka: message,
          _subject: subject,
          _replyto: email,
          _template: "table",
          _captcha: "false",
        }),
      });
      const data = (await response.json().catch(() => null)) as
        | { success?: string | boolean }
        | null;
      const ok = response.ok && data?.success !== false && data?.success !== "false";
      if (!ok) throw new Error("send failed");

      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
      setNotice("Poruka nije poslata. Proveri internet i pokušaj ponovo, ili mi piši direktno.");
    }
  }

  if (status === "sent") {
    return (
      <div className="contact-form contact-form--sent" role="status">
        <p className="eyebrow">Poruka je poslata</p>
        <p className="contact-form__thanks">
          Hvala! Javiću ti se u najkraćem roku, obično istog dana.
        </p>
        <button
          className="button button--outline"
          type="button"
          onClick={() => setStatus("idle")}
        >
          Pošalji novu poruku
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
        <label htmlFor="contact-name">Ime</label>
        <input
          autoComplete="name"
          disabled={sending}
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
          disabled={sending}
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
          disabled={sending}
          id="contact-phone"
          name="phone"
          placeholder="+381 ..."
          type="tel"
        />
      </div>
      <div className="form-field">
        <label htmlFor="contact-message">Poruka</label>
        <textarea
          disabled={sending}
          id="contact-message"
          name="message"
          placeholder="Reci mi ukratko šta ti je potrebno."
          required
          rows={4}
        />
      </div>
      {/* Zamka za botove — ljudi je ne vide */}
      <div aria-hidden="true" className="form-honeypot">
        <label htmlFor="contact-honey">Ne popunjavaj</label>
        <input autoComplete="off" id="contact-honey" name="_honey" tabIndex={-1} />
      </div>
      <button className="button button--accent" disabled={sending} type="submit">
        {sending ? (
          <>
            <span aria-hidden="true" className="button__spinner" /> Šaljem…
          </>
        ) : (
          <>
            Pošalji upit <span aria-hidden="true">↗</span>
          </>
        )}
      </button>
      <p aria-live="polite" className={status === "error" ? "form-hint form-hint--error" : "form-hint"}>
        {status === "error" ? (
          <>
            {notice}{" "}
            {notice.startsWith("Poruka nije") ? (
              <>
                <a href={mailtoHref}>Pošalji mejlom</a> ili pozovi{" "}
                <a href={profile.phoneHref}>{profile.phone}</a>.
              </>
            ) : null}
          </>
        ) : (
          "Poruka stiže direktno na moj mejl. Odgovaram obično istog dana."
        )}
      </p>
    </form>
  );
}
