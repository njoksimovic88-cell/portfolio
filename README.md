# Portfolio — video produkcija, dron i web

Portfolio sajt na srpskom za snimatelja i dron operatera, napravljen u Next.js
App Router-u.

## Pokretanje

```bash
npm install
npm run dev
```

Otvori [http://localhost:3000](http://localhost:3000). Za proveru pre objave:

```bash
npm run lint
npm run build
```

## Stranice

- `/` — početna stranica sa showreel mestom i karticama usluga
- `/portfolio` — primeri radova i filter po kategorijama
- `/portfolio/miris-kuhinje` — detaljna stranica pilot kulinarske emisije
- `/portfolio/ada-ciganlija` — galerija fotografija snimljenih dronom
- `/usluge` — snimanje, dron, Reels i web paket
- `/o-meni` — biografija, iskustvo, oprema i veštine
- `/kontakt` — kontakt forma i linkovi ka društvenim mrežama

## Lični podaci i mediji

Pre objave zameni probne podatke:

- `src/lib/site-data.ts` — ime, email primaoca forme, Instagram i WhatsApp linkovi,
  video putanje, opisi usluga i portfolio stavke
- `src/app/layout.tsx` — SEO opis sajta
- `src/app/o-meni/page.tsx` — biografiju i detalje o opremi

Dodaj svoje fajlove u `public/media/`:

- `showreel.mp4` — pozadinski video na početnoj stranici; po dodavanju upiši
  `"/media/showreel.mp4"` u `profile.showreelVideo` u `src/lib/site-data.ts`
- `showreel-poster.svg` — poster dok se video učitava; zameni ga svojom slikom
- `previews/snimanje.mp4`, `previews/dron.mp4`, `previews/reels.mp4`,
  `previews/web.mp4` — kratki preview snimci koji se puštaju pri hover-u na
  kartici usluge (samo uređaji sa pokazivačem)
- `portret.jpg` — fotografija na stranici „O meni“
- `services/` — zameni postojeće SVG placeholder ilustracije svojim slikama

Video projekta „Miris kuhinje“ i njegov poster nalaze se u `public/videos/`.
Kartični preview se pokreće pri hover-u mišem, dok detaljna stranica koristi
glavni video sa kontrolama i bez automatskog puštanja.

Fotografije projekta „Ada Ciganlija iz vazduha“ nalaze se u `public/images/`;
originalne fotografije se čuvaju odvojeno od optimizovanih JPG kopija koje
koristi sajt.

Za stvarne radove zameni stavke u `portfolioWorks` u
`src/lib/site-data.ts` i dodaj njihove slike/postere pod `public/media/`.
Portfolio ilustracije su demonstracioni placeholderi, nisu stvarni projekti.

Kontakt forma koristi `mailto:` i otvara podrazumevanu email aplikaciju
posetioca; za slanje bez email aplikacije potrebna je povezana serverska forma ili
servis za prijem poruka.
