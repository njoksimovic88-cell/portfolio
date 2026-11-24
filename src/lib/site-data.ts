export type ServiceCategory = "snimanje" | "dron" | "reels" | "web";

export type Service = {
  category: ServiceCategory;
  title: string;
  shortDescription: string;
  description: string;
  image: string;
  previewVideo?: string;
  symbol: string;
};

export type PortfolioWork = {
  title: string;
  category: ServiceCategory;
  image: string;
  kind: "video" | "fotografija" | "video + landing";
  description: string;
};

export const profile = {
  name: "Nemanja Joksimović",
  showreelVideo: "",
  email: "kontakt@primer.rs",
  instagramUrl: "",
  whatsappUrl:
    "https://wa.me/?text=Zdravo%2C%20zainteresovan%2Fna%20sam%20za%20video%20i%20web%20usluge.",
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
    image: "/media/services/dron.svg",
    previewVideo: "/media/previews/dron.mp4",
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
    title: "Brend film za lokalni biznis",
    category: "snimanje",
    image: "/media/services/snimanje.svg",
    kind: "video",
    description: "Primer mesta za video rad — zameniti stvarnim projektom.",
  },
  {
    title: "Atmosfera prostora",
    category: "snimanje",
    image: "/media/services/snimanje.svg",
    kind: "fotografija",
    description: "Primer mesta za fotografiju ili kadar iz videa.",
  },
  {
    title: "Lokacija iz vazduha",
    category: "dron",
    image: "/media/services/dron.svg",
    kind: "video",
    description: "Primer mesta za dron snimak — zameniti stvarnim projektom.",
  },
  {
    title: "Širi kadar, bolja priča",
    category: "dron",
    image: "/media/services/dron.svg",
    kind: "video",
    description: "Primer mesta za dron snimak — zameniti stvarnim projektom.",
  },
  {
    title: "Reels za salon",
    category: "reels",
    image: "/media/services/reels.svg",
    kind: "video",
    description: "Primer mesta za vertikalni video — zameniti stvarnim projektom.",
  },
  {
    title: "Kratka priča o proizvodu",
    category: "reels",
    image: "/media/services/reels.svg",
    kind: "video",
    description: "Primer mesta za vertikalni video — zameniti stvarnim projektom.",
  },
  {
    title: "Video + landing stranica",
    category: "web",
    image: "/media/services/web.svg",
    kind: "video + landing",
    description: "Primer prikaza videa i landing stranice u jednoj celini.",
  },
  {
    title: "Kampanja za lokalni brend",
    category: "web",
    image: "/media/services/web.svg",
    kind: "video + landing",
    description: "Primer prikaza videa i landing stranice u jednoj celini.",
  },
];

export const categoryLabels: Record<ServiceCategory, string> = {
  snimanje: "Snimanje",
  dron: "Dron",
  reels: "Reels",
  web: "Web",
};
