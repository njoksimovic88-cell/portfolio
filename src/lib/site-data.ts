import type { Lang } from "@/lib/i18n";

export type ServiceCategory = "snimanje" | "dron" | "reels" | "ai" | "web";

export type Service = {
  category: ServiceCategory;
  title: string;
  shortDescription: string;
  description: string;
  image: string;
  imageAlt?: string;
  previewVideo?: string;
  symbol: string;
};

export type PortfolioWork = {
  title: string;
  category: ServiceCategory;
  image: string;
  imageAlt?: string;
  previewVideo?: string;
  detailHref?: string;
  /** Spoljni link (Drive, živ sajt) — otvara se u novom tabu. */
  externalHref?: string;
  /** Vrsta rada, na jeziku stranice (npr. „video", „sajt" / "website"). */
  kind: string;
  description: string;
  /** Istaknut rad: prikazuje se prvi, preko cele širine, sa oznakom. */
  featured?: boolean;
  /** Natpis na istaknutoj kartici; bez njega stoji „Najnoviji projekat“. */
  badge?: string;
};

/**
 * Javna adresa sajta (za Google, sitemap i deljenje linkova).
 * Sajt je na Cloudflare Pages. Kad dobiješ svoj domen, promeni adresu ovde
 * ili je postavi kroz NEXT_PUBLIC_SITE_URL pri build-u.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://nemanja-joksimovic.pages.dev";

export const profile = {
  name: "Nemanja Joksimović",
  showreelVideo: "/videos/showreel.mp4",
  showreelPoster: "/videos/showreel-poster.jpg",
  portrait: "/images/nemanja-portret.jpg",
  /** Fotka iza kamere za sekciju „Iza kamere" — zameni pravom fotkom sa snimanja. */
  behindTheScenes: "/images/dron-ada-dva-camca.jpg",
  email: "njoksimovic88@gmail.com",
  phone: "064 111 3523",
  phoneHref: "tel:+381641113523",
  cvUrl: "/cv/Nemanja-Joksimovic-CV.pdf",
  /**
   * Kontakt forma šalje preko Web3Forms-a. Access Key se dobija besplatno na
   * https://web3forms.com (upiše se mejl, ključ stiže na mejl). Ključ je javan
   * po dizajnu — sme da stoji u kodu. Prazan ključ = forma nudi mejl/telefon.
   */
  contactEndpoint: "https://api.web3forms.com/submit",
  contactAccessKey: "25039441-757a-412d-83dc-e25d11e4b5cb",
  instagramUrl: "",
  linkedinUrl: "https://www.linkedin.com/in/nemanja-joksimovi%C4%87-5458731bb/",
  whatsappUrl:
    "https://wa.me/381641113523?text=Zdravo%2C%20zainteresovan%2Fna%20sam%20za%20video%20i%20web%20usluge.",
};

export const services: Service[] = [
  {
    category: "snimanje",
    title: "Snimanje",
    shortDescription: "Video koji priča tvoju priču.",
    description:
      "Promotivni i brend video sadržaj koji jasno predstavlja tvoj biznis. Od planiranja kadra do završne montaže — sadržaj prilagođen kanalu na kom će se gledati.",
    image: "/media/previews/snimanje-poster.jpg",
    imageAlt: "Voditelj u studijskoj kuhinji tokom snimanja emisije",
    previewVideo: "/media/previews/snimanje.mp4",
    symbol: "◉",
  },
  {
    category: "dron",
    title: "Dron",
    shortDescription: "Pogled iz potpuno novog ugla.",
    description:
      "Vazdušni kadrovi za promociju lokacija, objekata i događaja. Svaki let i snimanje planiraju se u skladu sa lokacijom i važećim pravilima.",
    image: "/images/dron-ada-marina.jpg",
    imageAlt: "Pogled iz vazduha na marinu na Adi Ciganliji",
    previewVideo: "/media/previews/dron.mp4",
    symbol: "⌁",
  },
  {
    category: "reels",
    title: "Reels",
    shortDescription: "Kratak format. Jak utisak.",
    description:
      "Vertikalni video za društvene mreže: dinamična montaža, jasna poruka i format spreman za objavu na Instagramu, TikToku i drugim kanalima.",
    image: "/media/previews/reels-poster.jpg",
    imageAlt: "Uspravni kadar voditeljke za društvene mreže",
    previewVideo: "/media/previews/reels.mp4",
    symbol: "▷",
  },
  {
    category: "web",
    title: "Web",
    shortDescription: "Sajt koji vodi do upita — i meri ih.",
    description:
      "Ceo sajt preuzimam na sebe: tekst, dizajn i izrada mobilno prilagođene stranice, kupovina i povezivanje domena, hosting i objava. Postavljam Google Analytics, Meta piksel ili Cloudflare analitiku, pa znaš koliko ljudi zove i piše — a posle objave održavam sajt i menjam sadržaj kad zatreba. Meta Ads kampanja može da dovede nove posetioce.",
    image: "/media/previews/web-poster.jpg",
    imageAlt: "Landing stranica Lacroma Beauty na ekranu telefona",
    previewVideo: "/media/previews/web.mp4",
    symbol: "↗",
  },
];

export const portfolioWorks: PortfolioWork[] = [
  {
    title: "R-TRANS Surčin – sajt firme",
    category: "web",
    image: "/images/r-trans.jpg",
    imageAlt:
      "Početna strana sajta R-TRANS Surčin: kombiji na carinskom terminalu i dugmad za poziv",
    externalHref: "https://rtrans.rs",
    kind: "sajt",
    featured: true,
    badge: "Sajt klijenta",
    description:
      "Kompletan sajt za prevoz robe sa carinskog terminala, od ideje do objave: tekst i dizajn, srpska i engleska verzija, poziv, WhatsApp i Viber jednim klikom, domen rtrans.rs, hosting na Cloudflare-u i praćenje poseta. Sajt je uživo, a ja ga održavam.",
  },
  {
    title: "Vaš stan – 3D sajt za građevinsku firmu",
    category: "web",
    image: "/images/vas-stan.jpg",
    imageAlt:
      "Početna strana sajta Vaš stan: stambena zgrada od opeke pred zalazak sunca",
    previewVideo: "/videos/vas-stan-kartica.mp4",
    externalHref: "/vas-stan/",
    kind: "sajt",
    featured: true,
    badge: "Novo · demo",
    description:
      "Demo za izmišljenu građevinsku firmu: skrolom se zgrada gradi od temelja do fasade, kupac bira sprat i stan, pa ga obilazi iznutra. Fotorealistični renderi, 3D scena i verzija za telefon.",
  },
  {
    title: "Ada Ciganlija iz vazduha",
    category: "dron",
    image: "/images/dron-ada-marina.jpg",
    imageAlt: "Pogled iz vazduha na marinu na Adi Ciganliji",
    detailHref: "/portfolio/ada-ciganlija",
    kind: "fotografija",
    description: "Galerija fotografija dronom iznad Ade Ciganlije.",
  },
  {
    title: "Miris kuhinje – pilot kulinarske emisije",
    category: "snimanje",
    image: "/videos/miris-kuhinje-poster.jpg",
    imageAlt: "Poster za pilot kulinarske emisije Miris kuhinje",
    previewVideo: "/videos/miris-kuhinje-kartica.mp4",
    detailHref: "/portfolio/miris-kuhinje",
    kind: "video",
    description:
      "Cela epizoda u studijskoj kuhinji: priprema, krupni planovi, plasiranje glavnog jela i dezerta.",
  },
  {
    title: "Snimanja širom sveta",
    category: "snimanje",
    image: "/images/svet/njujork.jpg",
    imageAlt: "Bruklinski most i Menhetn u Njujorku",
    detailHref: "/portfolio/svet",
    kind: "fotografija",
    description:
      "Jedanaest gradova na tri kontinenta, od Njujorka i Vašingtona do Pekinga i Nju Delhija — fotografije sa radnih putovanja.",
  },
  {
    title: "Beogradski maraton – graviranje medalja",
    category: "snimanje",
    image: "/videos/beogradski-maraton-poster.jpg",
    imageAlt: "Krupni plan gravirane medalje Beogradskog maratona",
    previewVideo: "/videos/beogradski-maraton-kartica.mp4",
    externalHref:
      "https://drive.google.com/file/d/1m-DAZ9acHcL33CN_mrAA83_UI9u6_UGu/view",
    kind: "video",
    description:
      "Brend aktivacija za Powerade i TechnoGroup: učesnici, štand, mašina u radu i krupni plan medalje.",
  },
  {
    title: "Yettel – brendirani video",
    category: "snimanje",
    image: "/videos/yettel-poster.jpg",
    imageAlt: "Voditeljka na ulici, kadar iz brendiranog videa za Yettel",
    previewVideo: "/videos/yettel-kartica.mp4",
    externalHref:
      "https://drive.google.com/file/d/1wy-krGJ4LUlxaAp0SzUujGO14jKtreFB/view",
    kind: "video",
    description:
      "Video sa voditeljkom na terenu, sa prelazima na grafiku i tekstom na ekranu.",
  },
  {
    title: "Naučno-tehnološki park Beograd",
    category: "dron",
    image: "/videos/ntp-beograd-poster.jpg",
    imageAlt: "Snimak dronom iznad Naučno-tehnološkog parka i Beograda",
    previewVideo: "/videos/ntp-beograd-kartica.mp4",
    externalHref:
      "https://drive.google.com/file/d/1Q1vB2X9IjsOpoFzkcfhvusCbr5XQx64x/view",
    kind: "video",
    description:
      "Konferencija Rising Stars: paneli, izlagači i publika, uz snimke dronom.",
  },
  {
    title: "AI UGC reklama",
    category: "ai",
    image: "/videos/ai-ugc-reklama-poster.jpg",
    imageAlt: "Kadar iz uspravne AI UGC reklame sa avatarom",
    detailHref: "/portfolio/ai-ugc-reklama",
    kind: "video",
    description:
      "Uspravna reklama za Reels i TikTok: scenario, AI naracija u ElevenLabs-u i avatar u HeyGen-u.",
  },
  {
    title: "Lacroma Beauty – landing stranica",
    category: "web",
    image: "/media/previews/web-poster.jpg",
    imageAlt: "Landing stranica Lacroma Beauty na ekranu telefona",
    previewVideo: "/media/previews/web.mp4",
    externalHref: "https://lacroma-beauty.netlify.app",
    kind: "landing stranica",
    description:
      "Usluge, cene, galerija i zakazivanje termina, uz Google Analytics i Meta piksel. Stranica je uživo.",
  },
  {
    title: "Mount Inn Devetka, Zlatibor – landing stranica",
    category: "web",
    image: "/images/mount-inn.jpg",
    imageAlt: "Apartman Mount Inn Devetka na Zlatiboru",
    externalHref: "https://apartman-zlatibor-centar.netlify.app",
    kind: "landing stranica",
    description:
      "Stranica za apartman na Zlatiboru: galerija, ponuda, mapa i brz upit preko WhatsApp-a i Vibera. Stranica je uživo.",
  },
];

export const categoryLabels: Record<ServiceCategory, string> = {
  snimanje: "Snimanje",
  dron: "Dron",
  reels: "Reels",
  ai: "AI video",
  web: "Web",
};

export const adaCiganlijaGallery = [
  {
    src: "/images/dron-ada-camac.jpg",
    alt: "Jedan čamac snimljen iz vazduha iznad tirkizne vode",
    caption: "Čamac iz vazduha",
  },
  {
    src: "/images/dron-ada-dva-camca.jpg",
    alt: "Dva čamca snimljena iz vazduha iznad vode",
    caption: "Dva čamca na vodi",
  },
  {
    src: "/images/dron-ada-marina.jpg",
    alt: "Marina na Adi Ciganliji snimljena iz vazduha",
    caption: "Marina na Adi Ciganliji",
  },
];

export const svetGallery = [
  { src: "/images/svet/njujork.jpg", alt: "Bruklinski most i neboderi Menhetna", caption: "Njujork — Bruklinski most" },
  { src: "/images/svet/vasington.jpg", alt: "Kupola Kapitola iza krošnji drveća", caption: "Vašington — Kapitol" },
  { src: "/images/svet/pariz.jpg", alt: "Ajfelova kula u sumrak, iznad pariskih zgrada", caption: "Pariz" },
  { src: "/images/svet/glazgov.jpg", alt: "Obala reke Klajd u Glazgovu u sumrak, sa kranom i dvoranama", caption: "Glazgov" },
  { src: "/images/svet/kijev.jpg", alt: "Andrejevska crkva iznad zelenila", caption: "Kijev — Andrejevska crkva" },
  { src: "/images/svet/jerusalim.jpg", alt: "Krovovi Starog grada u Jerusalimu", caption: "Jerusalim — Stari grad" },
  { src: "/images/svet/delhi.jpg", alt: "Prometna ulica sa rikšama u Nju Delhiju", caption: "Nju Delhi" },
  { src: "/images/svet/peking.jpg", alt: "Kapija muzeja Zabranjenog grada", caption: "Peking — Zabranjeni grad" },
  { src: "/images/svet/kineski-zid.jpg", alt: "Kineski zid koji se proteže preko zelenih brda", caption: "Kineski zid" },
  { src: "/images/svet/sangaj.jpg", alt: "Osvetljeni neboderi Šangaja noću, odraženi u reci", caption: "Šangaj" },
  { src: "/images/svet/kjoto.jpg", alt: "Pagoda u Kjotu iza rascvetale trešnje", caption: "Kjoto" },
];


/** Brojke koje se animirano broje u sekciji „Iza kamere". */
export const stats: { value: number; suffix: string; label: string }[] = [
  { value: 13, suffix: "+", label: "godina iza kamere" },
  { value: 30000, suffix: "+", label: "sati snimanja" },
];

/* ------------------------------------------------------------------ */
/* Engleska verzija sadržaja (stranice pod /en).                       */
/* Kad menjaš tekst gore na srpskom, promeni i ovde.                    */
/* ------------------------------------------------------------------ */

export const servicesEn: Service[] = [
  {
    category: "snimanje",
    title: "Filming",
    shortDescription: "Video that tells your story.",
    description:
      "Promotional and brand video that presents your business clearly. From planning the shots to the final edit, made for the channel where people will watch it.",
    image: "/media/previews/snimanje-poster.jpg",
    imageAlt: "A host in a studio kitchen during a TV show shoot",
    previewVideo: "/media/previews/snimanje.mp4",
    symbol: "◉",
  },
  {
    category: "dron",
    title: "Drone",
    shortDescription: "A view from a whole new angle.",
    description:
      "Aerial footage to promote places, buildings and events. Every flight is planned around the location and the rules that apply there.",
    image: "/images/dron-ada-marina.jpg",
    imageAlt: "Aerial view of the marina at Ada Ciganlija, Belgrade",
    previewVideo: "/media/previews/dron.mp4",
    symbol: "⌁",
  },
  {
    category: "reels",
    title: "Reels",
    shortDescription: "Short format. Strong impression.",
    description:
      "Vertical video for social media: dynamic editing, a clear message and a format ready to post on Instagram, TikTok and other channels.",
    image: "/media/previews/reels-poster.jpg",
    imageAlt: "Vertical shot of a presenter for social media",
    previewVideo: "/media/previews/reels.mp4",
    symbol: "▷",
  },
  {
    category: "web",
    title: "Web",
    shortDescription: "A website that brings enquiries, and measures them.",
    description:
      "I take care of the whole website: copy, design and a mobile-friendly build, buying and connecting the domain, hosting and launch. I set up Google Analytics, the Meta pixel or Cloudflare analytics, so you know how many people call and write. After launch I maintain the site and update content when needed. A Meta Ads campaign can bring in new visitors.",
    image: "/media/previews/web-poster.jpg",
    imageAlt: "The Lacroma Beauty landing page on a phone screen",
    previewVideo: "/media/previews/web.mp4",
    symbol: "↗",
  },
];

export const portfolioWorksEn: PortfolioWork[] = [
  {
    title: "R-TRANS Surčin – company website",
    category: "web",
    image: "/images/r-trans.jpg",
    imageAlt:
      "R-TRANS Surčin home page: vans at the customs terminal and call buttons",
    externalHref: "https://rtrans.rs",
    kind: "website",
    featured: true,
    badge: "Client website",
    description:
      "A complete website for a goods transport company at the customs terminal, from idea to launch: copy and design, Serbian and English versions, one-tap call, WhatsApp and Viber, the rtrans.rs domain, hosting on Cloudflare and visitor tracking. The site is live, and I maintain it.",
  },
  {
    title: "Vaš stan – 3D website for a construction company",
    category: "web",
    image: "/images/vas-stan.jpg",
    imageAlt:
      "Vaš stan home page: a brick apartment building before sunset",
    previewVideo: "/videos/vas-stan-kartica.mp4",
    externalHref: "/vas-stan/",
    kind: "website",
    featured: true,
    badge: "New · demo",
    description:
      "A demo for an invented construction company: scrolling builds the block from foundation to facade, then buyers pick a floor and an apartment and walk through it. Photorealistic renders, a 3D scene and a phone version. The demo is in Serbian.",
  },
  {
    title: "Ada Ciganlija from above",
    category: "dron",
    image: "/images/dron-ada-marina.jpg",
    imageAlt: "Aerial view of the marina at Ada Ciganlija, Belgrade",
    detailHref: "/en/portfolio/ada-ciganlija",
    kind: "photography",
    description: "A gallery of drone photos over Ada Ciganlija in Belgrade.",
  },
  {
    title: "Miris kuhinje – cooking show pilot",
    category: "snimanje",
    image: "/videos/miris-kuhinje-poster.jpg",
    imageAlt: "Poster for the Miris kuhinje cooking show pilot",
    previewVideo: "/videos/miris-kuhinje-kartica.mp4",
    detailHref: "/en/portfolio/miris-kuhinje",
    kind: "video",
    description:
      "A full episode in a studio kitchen: preparation, close-ups, plating the main course and dessert.",
  },
  {
    title: "Filming around the world",
    category: "snimanje",
    image: "/images/svet/njujork.jpg",
    imageAlt: "Brooklyn Bridge and Manhattan in New York",
    detailHref: "/en/portfolio/world",
    kind: "photography",
    description:
      "Eleven cities on three continents, from New York and Washington to Beijing and New Delhi. Photos from work trips.",
  },
  {
    title: "Belgrade Marathon – medal engraving",
    category: "snimanje",
    image: "/videos/beogradski-maraton-poster.jpg",
    imageAlt: "Close-up of an engraved Belgrade Marathon medal",
    previewVideo: "/videos/beogradski-maraton-kartica.mp4",
    externalHref:
      "https://drive.google.com/file/d/1m-DAZ9acHcL33CN_mrAA83_UI9u6_UGu/view",
    kind: "video",
    description:
      "A brand activation for Powerade and TechnoGroup: runners, the stand, the machine at work and a close-up of the medal.",
  },
  {
    title: "Yettel – branded video",
    category: "snimanje",
    image: "/videos/yettel-poster.jpg",
    imageAlt: "A presenter on the street, a shot from a branded video for Yettel",
    previewVideo: "/videos/yettel-kartica.mp4",
    externalHref:
      "https://drive.google.com/file/d/1wy-krGJ4LUlxaAp0SzUujGO14jKtreFB/view",
    kind: "video",
    description:
      "A video with a presenter on location, with transitions to graphics and on-screen text.",
  },
  {
    title: "Science and Technology Park Belgrade",
    category: "dron",
    image: "/videos/ntp-beograd-poster.jpg",
    imageAlt: "Drone shot over the Science and Technology Park and Belgrade",
    previewVideo: "/videos/ntp-beograd-kartica.mp4",
    externalHref:
      "https://drive.google.com/file/d/1Q1vB2X9IjsOpoFzkcfhvusCbr5XQx64x/view",
    kind: "video",
    description:
      "The Rising Stars conference: panels, exhibitors and the audience, with drone footage.",
  },
  {
    title: "AI UGC ad",
    category: "ai",
    image: "/videos/ai-ugc-reklama-poster.jpg",
    imageAlt: "A shot from a vertical AI UGC ad with an avatar",
    detailHref: "/en/portfolio/ai-ugc-ad",
    kind: "video",
    description:
      "A vertical ad for Reels and TikTok: script, AI voice-over in ElevenLabs and an avatar in HeyGen.",
  },
  {
    title: "Lacroma Beauty – landing page",
    category: "web",
    image: "/media/previews/web-poster.jpg",
    imageAlt: "The Lacroma Beauty landing page on a phone screen",
    previewVideo: "/media/previews/web.mp4",
    externalHref: "https://lacroma-beauty.netlify.app",
    kind: "landing page",
    description:
      "Services, prices, a gallery and appointment booking, with Google Analytics and the Meta pixel. The page is live.",
  },
  {
    title: "Mount Inn Devetka, Zlatibor – landing page",
    category: "web",
    image: "/images/mount-inn.jpg",
    imageAlt: "Mount Inn Devetka apartment on Zlatibor",
    externalHref: "https://apartman-zlatibor-centar.netlify.app",
    kind: "landing page",
    description:
      "A page for an apartment on Zlatibor: gallery, offer, map and quick enquiries via WhatsApp and Viber. The page is live.",
  },
];

export const categoryLabelsEn: Record<ServiceCategory, string> = {
  snimanje: "Filming",
  dron: "Drone",
  reels: "Reels",
  ai: "AI video",
  web: "Web",
};

export const adaCiganlijaGalleryEn = [
  {
    src: "/images/dron-ada-camac.jpg",
    alt: "A single boat seen from above over turquoise water",
    caption: "A boat from above",
  },
  {
    src: "/images/dron-ada-dva-camca.jpg",
    alt: "Two boats seen from above on the water",
    caption: "Two boats on the water",
  },
  {
    src: "/images/dron-ada-marina.jpg",
    alt: "The marina at Ada Ciganlija seen from above",
    caption: "The marina at Ada Ciganlija",
  },
];

export const svetGalleryEn = [
  { src: "/images/svet/njujork.jpg", alt: "Brooklyn Bridge and the Manhattan skyline", caption: "New York — Brooklyn Bridge" },
  { src: "/images/svet/vasington.jpg", alt: "The Capitol dome behind the trees", caption: "Washington — the Capitol" },
  { src: "/images/svet/pariz.jpg", alt: "The Eiffel Tower at dusk above Paris rooftops", caption: "Paris" },
  { src: "/images/svet/glazgov.jpg", alt: "The River Clyde in Glasgow at dusk, with a crane and concert halls", caption: "Glasgow" },
  { src: "/images/svet/kijev.jpg", alt: "St Andrew's Church above the greenery", caption: "Kyiv — St Andrew's Church" },
  { src: "/images/svet/jerusalim.jpg", alt: "Rooftops of the Old City of Jerusalem", caption: "Jerusalem — the Old City" },
  { src: "/images/svet/delhi.jpg", alt: "A busy street with rickshaws in New Delhi", caption: "New Delhi" },
  { src: "/images/svet/peking.jpg", alt: "The gate of the Forbidden City museum", caption: "Beijing — the Forbidden City" },
  { src: "/images/svet/kineski-zid.jpg", alt: "The Great Wall of China stretching over green hills", caption: "The Great Wall of China" },
  { src: "/images/svet/sangaj.jpg", alt: "Shanghai skyscrapers lit up at night, reflected in the river", caption: "Shanghai" },
  { src: "/images/svet/kjoto.jpg", alt: "A pagoda in Kyoto behind cherry blossoms", caption: "Kyoto" },
];

export const statsEn: typeof stats = [
  { value: 13, suffix: "+", label: "years behind the camera" },
  { value: 30000, suffix: "+", label: "hours of filming" },
];

/** Sadržaj za izabrani jezik. */
export const content = {
  sr: {
    services,
    portfolioWorks,
    categoryLabels,
    adaCiganlijaGallery,
    svetGallery,
    stats,
  },
  en: {
    services: servicesEn,
    portfolioWorks: portfolioWorksEn,
    categoryLabels: categoryLabelsEn,
    adaCiganlijaGallery: adaCiganlijaGalleryEn,
    svetGallery: svetGalleryEn,
    stats: statsEn,
  },
} satisfies Record<Lang, unknown>;
