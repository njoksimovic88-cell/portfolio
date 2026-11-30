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

    if (!profile.contactAccessKey) {
      setStatus("error");
      setNotice("Poruka nije poslata — forma još nije povezana sa mejlom.");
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
          ? "Poruka nije poslata — servis ne odgovara. Pokušaj ponovo za minut, ili mi piši direktno."
          : "Poruka nije poslata. Proveri internet i pokušaj ponovo, ili mi piši direktno.",
      );
    } finally {
      window.clearTimeout(timeout);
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
