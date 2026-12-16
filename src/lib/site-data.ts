export type ServiceCategory = "snimanje" | "dron" | "reels" | "web";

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
  kind: "video" | "fotografija" | "landing stranica" | "sajt";
  description: string;
  /** Istaknut rad: prikazuje se prvi, preko cele širine, sa oznakom. */
  featured?: boolean;
};

/**
 * Javna adresa sajta (za Google, sitemap i deljenje linkova).
 * Kad dobiješ svoj domen, postavi NEXT_PUBLIC_SITE_URL na Vercelu
 * (npr. https://nemanjajoksimovic.com). Do tada se koristi Vercel adresa.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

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
    description:
      "Kompletan sajt za prevoz robe sa carinskog terminala, od ideje do objave: tekst i dizajn, srpska i engleska verzija, poziv, WhatsApp i Viber jednim klikom, domen rtrans.rs, hosting na Cloudflare-u i praćenje poseta. Sajt je uživo, a ja ga održavam.",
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
    category: "reels",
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
  { value: 12, suffix: "+", label: "godina iza kamere" },
  { value: 30000, suffix: "+", label: "sati snimanja" },
];
