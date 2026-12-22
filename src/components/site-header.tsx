"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  langFromPath,
  languages,
  localePath,
  switchPath,
} from "@/lib/i18n";
import { profile } from "@/lib/site-data";

const labels = {
  sr: {
    nav: [
      { href: "/", label: "Početna" },
      { href: "/portfolio", label: "Radovi" },
      { href: "/usluge", label: "Usluge" },
      { href: "/o-meni", label: "O meni" },
    ],
    contact: "Kontakt",
    home: "Početna stranica",
    openMenu: "Otvori navigaciju",
    closeMenu: "Zatvori navigaciju",
    mainNav: "Glavna navigacija",
    langNav: "Izbor jezika",
  },
  en: {
    nav: [
      { href: "/", label: "Home" },
      { href: "/portfolio", label: "Work" },
      { href: "/usluge", label: "Services" },
      { href: "/o-meni", label: "About" },
    ],
    contact: "Contact",
    home: "Home page",
    openMenu: "Open navigation",
    closeMenu: "Close navigation",
    mainNav: "Main navigation",
    langNav: "Choose language",
  },
};

const langNames = { sr: "Srpski", en: "English" };

const trim = (path: string) => path.replace(/\/+$/, "");

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const lang = langFromPath(pathname);
  const t = labels[lang];

  // Jezik dokumenta za čitače ekrana i prevodioce pregledača.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const isCurrent = (srHref: string) =>
    trim(pathname) === trim(localePath(lang, srHref));

  return (
    <header className="site-header" id="top">
      <div className="site-header__inner">
        <Link
          aria-label={t.home}
          className="wordmark"
          href={localePath(lang, "/")}
          onClick={() => setMenuOpen(false)}
        >
          <span aria-hidden="true" className="wordmark__mark">
            NJ
          </span>
          <span>{profile.name}</span>
        </Link>
        <div className="site-header__end">
          <nav
            aria-label={t.mainNav}
            className={`site-nav${menuOpen ? " site-nav--open" : ""}`}
          >
            {t.nav.map((item) => (
              <Link
                aria-current={isCurrent(item.href) ? "page" : undefined}
                className="site-nav__link"
                href={localePath(lang, item.href)}
                key={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              aria-current={isCurrent("/kontakt") ? "page" : undefined}
              className="site-nav__link site-nav__cta"
              href={localePath(lang, "/kontakt")}
              onClick={() => setMenuOpen(false)}
            >
              {t.contact} <span aria-hidden="true">↗</span>
            </Link>
          </nav>
          <div aria-label={t.langNav} className="lang-switch" role="group">
            {languages.map((code) => (
              <Link
                aria-current={code === lang ? "true" : undefined}
                aria-label={langNames[code]}
                className="lang-switch__link"
                href={switchPath(pathname, code)}
                hrefLang={code}
                key={code}
                lang={code}
                onClick={() => setMenuOpen(false)}
              >
                {code.toUpperCase()}
              </Link>
            ))}
          </div>
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            type="button"
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
      </div>
    </header>
  );
}
