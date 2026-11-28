import Link from "next/link";
import { profile } from "@/lib/site-data";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <Link className="wordmark" href="/">
          <span aria-hidden="true" className="wordmark__mark">
            NJ
          </span>
          <span>{profile.name}</span>
        </Link>
        <span className="site-footer__note">
          Video produkcija · Dron · Web
        </span>
        <div className="site-footer__links">
          <Link href="/portfolio">Radovi</Link>
          <Link href="/kontakt">Kontakt</Link>
          <a href="#top">Na vrh ↑</a>
        </div>
      </div>
    </footer>
  );
}
