"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { profile } from "@/lib/site-data";

const navigation = [
  { href: "/", label: "Početna" },
  { href: "/portfolio", label: "Radovi" },
  { href: "/usluge", label: "Usluge" },
  { href: "/o-meni", label: "O meni" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-header" id="top">
      <div className="site-header__inner">
        <Link
          aria-label="Početna stranica"
          className="wordmark"
          href="/"
          onClick={() => setMenuOpen(false)}
        >
          <span aria-hidden="true" className="wordmark__mark">
            IP
          </span>
          <span>{profile.name}</span>
        </Link>
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Zatvori navigaciju" : "Otvori navigaciju"}
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          type="button"
        >
          {menuOpen ? "×" : "☰"}
        </button>
        <nav
          aria-label="Glavna navigacija"
          className={`site-nav${menuOpen ? " site-nav--open" : ""}`}
        >
          {navigation.map((item) => (
            <Link
              aria-current={pathname === item.href ? "page" : undefined}
              className="site-nav__link"
              href={item.href}
              key={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            aria-current={pathname === "/kontakt" ? "page" : undefined}
            className="site-nav__link site-nav__cta"
            href="/kontakt"
            onClick={() => setMenuOpen(false)}
          >
            Kontakt <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
