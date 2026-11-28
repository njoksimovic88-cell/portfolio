# Memorija projekta

## Svrha
- Portfolio na srpskom za snimatelja i dron operatera sa 12+ godina televizijskog iskustva (Pink, RTS, Tanjug), uz usluge izrade landing stranica.
- Publika su firme, saloni i lokalni biznisi kojima trebaju video sadržaj i web prisustvo.
- Ime vlasnika je Nemanja Joksimović; kontakt, fotografije, video-snimci, oprema i radovi ostaju označeni kao podaci za zamenu dok ih korisnik ne dostavi.

## Tehnologije i struktura
- Next.js 16.4.6 sa App Router-om; aplikacioni kod je u `src/app/`.
- TypeScript sa uključenim strogim proverama; alias `@/*` vodi na `src/*`.
- React 19.3.0, Tailwind CSS 4 i ESLint.
- Glavne rute: `/`, `/portfolio`, `/usluge`, `/o-meni` i `/kontakt`.
- Glavni UI fajlovi su u `src/components/`; tekstovi, kategorije i primeri radova su u `src/lib/site-data.ts`; globalni stilovi su u `src/app/globals.css`.
- Korisnički mediji se dodaju pod `public/media/`, fotografije pod `public/images/`, a video-snimci pod `public/videos/`; postojeći SVG-ovi su samo vizuelni placeholderi.
- Vizuelni stil: filmska tamna pozadina `#111210`, topla svetla tipografija `#f1ede4` i bakarno-terakota akcent `#d56b46`; sekcije koriste nijanse ugljeno-sive uz diskretne filmske detalje.

## Komande
- `npm run dev` — pokretanje razvojnog servera na `http://localhost:3000`.
- `npm run lint` — ESLint provera.
- `npm run build` — produkcijska kompilacija i TypeScript provera.

## Smernice
- Zadrži App Router i postojeću strukturu u `src/app/`; koristi postojeće zavisnosti pre dodavanja novih.
- Pre izmene Next.js koda proveri odgovarajuću dokumentaciju isporučenu u `node_modules/next/dist/docs/`, jer ova verzija može imati promenjene API-je i konvencije.
- Održavaj `lang="sr"` i tekstualni sadržaj na srpskom kada je sadržaj namenjen posetiocima, osim ako korisnik zatraži drugi jezik.
- Pre objave zameni profilne podatke, demonstracione portfolio stavke, SVG ilustracije i putanje medija stvarnim podacima vlasnika.
- Posle promena pokreni najmanju odgovarajuću proveru; za izmene aplikacionog koda koristi `npm run lint` i/ili `npm run build`.
