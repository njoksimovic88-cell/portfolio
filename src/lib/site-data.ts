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
  kind: "video" | "fotografija" | "landing stranica";
  description: string;
};

export const profile = {
  name: "Nemanja Joksimović",
  showreelVideo: "",
  email: "njoksimovic88@gmail.com",
  phone: "064 111 3523",
  phoneHref: "tel:+381641113523",
  cvUrl: "/cv/Nemanja-Joksimovic-CV.pdf",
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
    image: "/media/services/snimanje.svg",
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
    symbol: "⌁",
  },
  {
    category: "reels",
    title: "Reels",
    shortDescription: "Kratak format. Jak utisak.",
    description:
      "Vertikalni video za društvene mreže: dinamična montaža, jasna poruka i format spreman za objavu na Instagramu, TikToku i drugim kanalima.",
    image: "/media/services/reels.svg",
    previewVideo: "/media/previews/reels.mp4",
    symbol: "▷",
  },
  {
    category: "web",
    title: "Web",
    shortDescription: "Landing stranica koja vodi do upita.",
    description:
      "Brza, mobilno prilagođena landing stranica koja spaja ponudu, video i jasan poziv na akciju — da potencijalni klijent zna šta nudite i kako da vas kontaktira.",
    image: "/media/services/web.svg",
    previewVideo: "/media/previews/web.mp4",
    symbol: "↗",
  },
];

export const portfolioWorks: PortfolioWork[] = [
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
    image: "/media/services/web.svg",
    imageAlt: "Ilustracija landing stranice",
    externalHref: "https://lacroma-beauty.netlify.app",
    kind: "landing stranica",
    description:
      "Usluge, cene, galerija i zakazivanje termina, uz Google Analytics i Meta piksel. Stranica je uživo.",
  },
  {
    title: "Mount Inn Devetka, Zlatibor",
    category: "web",
    image: "/media/services/web.svg",
    imageAlt: "Ilustracija landing stranice",
    externalHref: "https://claude.ai/artifact/CpqdVBzue52LaV31JDWmsV",
    kind: "landing stranica",
    description: "Stranica za smeštaj, sa ponudom i kontaktom.",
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
