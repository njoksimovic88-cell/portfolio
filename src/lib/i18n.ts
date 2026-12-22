/**
 * Dva jezika sajta: srpski (podrazumevano, bez prefiksa) i engleski (/en).
 * Svaka srpska stranica ima englesku verziju; dugmad SR / EN u zaglavlju
 * vode na isti sadržaj na drugom jeziku.
 */
export type Lang = "sr" | "en";

export const languages: Lang[] = ["sr", "en"];

/** Srpska putanja → engleska putanja. */
const enPaths: Record<string, string> = {
  "/": "/en",
  "/portfolio": "/en/portfolio",
  "/usluge": "/en/services",
  "/o-meni": "/en/about",
  "/kontakt": "/en/contact",
  "/portfolio/ada-ciganlija": "/en/portfolio/ada-ciganlija",
  "/portfolio/miris-kuhinje": "/en/portfolio/miris-kuhinje",
  "/portfolio/svet": "/en/portfolio/world",
  "/portfolio/ai-ugc-reklama": "/en/portfolio/ai-ugc-ad",
};

const srPaths: Record<string, string> = Object.fromEntries(
  Object.entries(enPaths).map(([sr, en]) => [en, sr]),
);

/** Ukloni završnu kosu crtu (osim za „/"). */
function clean(path: string) {
  return path.length > 1 ? path.replace(/\/+$/, "") : path;
}

export function langFromPath(pathname: string): Lang {
  const path = clean(pathname);
  return path === "/en" || path.startsWith("/en/") ? "en" : "sr";
}

/**
 * Putanja na željenom jeziku. Prima srpsku putanju (kako je zapisana u kodu),
 * a vraća je na `lang`. Sidro (#dron) se čuva.
 */
export function localePath(lang: Lang, srPath: string): string {
  const [path, hash] = srPath.split("#");
  const target = lang === "en" ? enPaths[clean(path)] ?? path : path;
  return hash ? `${target}#${hash}` : target;
}

/** Ista stranica na drugom jeziku (za dugmad SR / EN). */
export function switchPath(pathname: string, to: Lang): string {
  const path = clean(pathname);
  const from = langFromPath(path);
  if (from === to) return path;
  if (to === "en") return enPaths[path] ?? "/en";
  return srPaths[path] ?? "/";
}

/** Engleska putanja za srpsku (za hreflang i sitemap). */
export function enPathFor(srPath: string): string {
  return enPaths[clean(srPath)] ?? "/en";
}
