"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { langFromPath, localePath } from "@/lib/i18n";
import { profile } from "@/lib/site-data";

const labels = {
  sr: { note: "Video produkcija · Dron · Web", work: "Radovi", contact: "Kontakt", top: "Na vrh ↑" },
  en: { note: "Video production · Drone · Web", work: "Work", contact: "Contact", top: "Back to top ↑" },
};

export default function SiteFooter() {
  const lang = langFromPath(usePathname());
  const t = labels[lang];

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <Link className="wordmark" href={localePath(lang, "/")}>
          <span aria-hidden="true" className="wordmark__mark">
            NJ
          </span>
          <span>{profile.name}</span>
        </Link>
        <span className="site-footer__note">{t.note}</span>
        <div className="site-footer__links">
          <Link href={localePath(lang, "/portfolio")}>{t.work}</Link>
          <Link href={localePath(lang, "/kontakt")}>{t.contact}</Link>
          <a href={profile.linkedinUrl} rel="noreferrer" target="_blank">
            LinkedIn
          </a>
          <a href="#top">{t.top}</a>
        </div>
      </div>
    </footer>
  );
}
