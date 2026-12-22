import Image from "next/image";
import Link from "next/link";
import { localePath, type Lang } from "@/lib/i18n";
import { content } from "@/lib/site-data";

/* Stranice pojedinačnih radova (galerije i video), na oba jezika. */

const back = { sr: "Nazad na portfolio", en: "Back to portfolio" };
const noVideo = {
  sr: "Vaš pregledač ne podržava reprodukciju ovog video snimka.",
  en: "Your browser does not support playing this video.",
};

function ProjectHeading({
  lang,
  eyebrow,
  title,
  description,
}: {
  lang: Lang;
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-hero">
      <div className="page-wrap page-heading project-heading">
        <Link
          className="text-link project-back-link"
          href={localePath(lang, "/portfolio")}
        >
          <span aria-hidden="true">←</span> {back[lang]}
        </Link>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-heading__description">{description}</p>
      </div>
    </section>
  );
}

function Gallery({
  images,
  eager,
}: {
  images: { src: string; alt: string; caption: string }[];
  eager: number;
}) {
  return (
    <section className="section project-gallery-section">
      <div className="page-wrap project-gallery">
        {images.map((image, index) => (
          <figure className="project-gallery__item" key={image.src}>
            <Image
              alt={image.alt}
              className="project-gallery__image"
              fill
              loading={index < eager ? "eager" : "lazy"}
              sizes="(max-width: 680px) 100vw, (max-width: 1000px) 50vw, 33vw"
              src={image.src}
            />
            <figcaption>{image.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ---------- Ada Ciganlija ---------- */

export const adaMeta = {
  sr: {
    title: "Ada Ciganlija iz vazduha | Portfolio",
    shareTitle: "Ada Ciganlija iz vazduha — Nemanja Joksimović",
    description: "Galerija fotografija Ade Ciganlije snimljenih iz vazduha.",
  },
  en: {
    title: "Ada Ciganlija from above | Portfolio",
    shareTitle: "Ada Ciganlija from above — Nemanja Joksimović",
    description: "A gallery of aerial photos of Ada Ciganlija in Belgrade.",
  },
};

const adaCopy = {
  sr: {
    eyebrow: "Dron · Fotografija",
    title: "Ada Ciganlija iz vazduha",
    description: "Pogledi iz vazduha na čamce i marinu na Adi Ciganliji.",
  },
  en: {
    eyebrow: "Drone · Photography",
    title: "Ada Ciganlija from above",
    description:
      "Aerial views of boats and the marina at Ada Ciganlija, a river island in Belgrade.",
  },
};

export function AdaCiganlijaPage({ lang }: { lang: Lang }) {
  return (
    <>
      <ProjectHeading lang={lang} {...adaCopy[lang]} />
      <Gallery eager={1} images={content[lang].adaCiganlijaGallery} />
    </>
  );
}

/* ---------- Snimanja širom sveta ---------- */

export const svetMeta = {
  sr: {
    title: "Snimanja širom sveta | Portfolio",
    shareTitle: "Snimanja širom sveta — Nemanja Joksimović",
    description:
      "Fotografije sa radnih putovanja: Njujork, Vašington, Pariz, Glazgov, Kijev, Jerusalim, Nju Delhi, Peking, Šangaj i Kjoto.",
  },
  en: {
    title: "Filming around the world | Portfolio",
    shareTitle: "Filming around the world — Nemanja Joksimović",
    description:
      "Photos from work trips: New York, Washington, Paris, Glasgow, Kyiv, Jerusalem, New Delhi, Beijing, Shanghai and Kyoto.",
  },
};

const svetCopy = {
  sr: {
    eyebrow: "Snimanje · Fotografija",
    title: "Snimanja širom sveta",
    description:
      "Posao snimatelja, od uključenja uživo do snimanja na terenu, odveo me je u jedanaest gradova na tri kontinenta. Ove fotografije su nastale usput, na radnim putovanjima.",
  },
  en: {
    eyebrow: "Filming · Photography",
    title: "Filming around the world",
    description:
      "Working as a videographer, from live broadcasts to filming on location, has taken me to eleven cities on three continents. I took these photos along the way, on work trips.",
  },
};

export function SvetPage({ lang }: { lang: Lang }) {
  return (
    <>
      <ProjectHeading lang={lang} {...svetCopy[lang]} />
      <Gallery eager={3} images={content[lang].svetGallery} />
    </>
  );
}

/* ---------- Miris kuhinje ---------- */

export const mirisMeta = {
  sr: {
    title: "Miris kuhinje – pilot kulinarske emisije | Portfolio",
    shareTitle: "Miris kuhinje – pilot kulinarske emisije — Nemanja Joksimović",
    description:
      "Pogledaj pilot kulinarske emisije Miris kuhinje iz portfolio radova Nemanje Joksimovića.",
  },
  en: {
    title: "Miris kuhinje – cooking show pilot | Portfolio",
    shareTitle: "Miris kuhinje – cooking show pilot — Nemanja Joksimović",
    description:
      "Watch the pilot of the cooking show Miris kuhinje from Nemanja Joksimović's portfolio.",
  },
};

const mirisCopy = {
  sr: {
    eyebrow: "Snimanje · Kulinarska emisija",
    title: "Miris kuhinje – pilot kulinarske emisije",
    description:
      "Pilot epizoda kulinarske emisije — priča, atmosfera i ukusi predstavljeni kroz pokretne slike.",
    caption: "Pilot kulinarske emisije „Miris kuhinje“.",
  },
  en: {
    eyebrow: "Filming · Cooking show",
    title: "Miris kuhinje – cooking show pilot",
    description:
      "The pilot episode of a cooking show: the story, the atmosphere and the flavours, told through moving pictures.",
    caption: "Pilot of the cooking show “Miris kuhinje” (The Smell of the Kitchen).",
  },
};

export function MirisKuhinjePage({ lang }: { lang: Lang }) {
  const t = mirisCopy[lang];
  return (
    <>
      <ProjectHeading
        description={t.description}
        eyebrow={t.eyebrow}
        lang={lang}
        title={t.title}
      />
      <section className="section project-video-section">
        <div className="page-wrap">
          <video
            aria-label={t.title}
            className="project-video"
            controls
            playsInline
            poster="/videos/miris-kuhinje-poster.jpg"
            preload="metadata"
          >
            <source src="/videos/miris-kuhinje.mp4" type="video/mp4" />
            {noVideo[lang]}
          </video>
          <p className="project-video-caption">{t.caption}</p>
        </div>
      </section>
    </>
  );
}

/* ---------- AI UGC reklama ---------- */

export const aiUgcMeta = {
  sr: {
    title: "AI UGC reklama | Portfolio",
    shareTitle: "AI UGC reklama — Nemanja Joksimović",
    description:
      "Uspravna AI UGC reklama za Reels i TikTok: scenario, AI naracija u ElevenLabs-u i avatar u HeyGen-u.",
  },
  en: {
    title: "AI UGC ad | Portfolio",
    shareTitle: "AI UGC ad — Nemanja Joksimović",
    description:
      "A vertical AI UGC ad for Reels and TikTok: script, AI voice-over in ElevenLabs and an avatar in HeyGen.",
  },
};

const aiUgcCopy = {
  sr: {
    eyebrow: "Reels · AI video",
    title: "AI UGC reklama",
    description:
      "Sedamnaest sekundi, uspravni format za Reels i TikTok. Tekst sam napisao sam, glas sam generisao u ElevenLabs-u, a avatar u HeyGen-u prati taj snimak.",
    videoLabel: "AI UGC reklama, 17 sekundi",
    caption:
      "Zašto glas iz drugog alata: HeyGen na srpskom pogrešno izgovara imena brendova, pa naraciju pravim u ElevenLabs-u, a HeyGen koristim samo za lik. Koncept rađen kao primer, nije objavljena reklama. Vodeni žig je od besplatnog naloga.",
  },
  en: {
    eyebrow: "Reels · AI video",
    title: "AI UGC ad",
    description:
      "Seventeen seconds in vertical format for Reels and TikTok. I wrote the script myself, generated the voice in ElevenLabs, and the HeyGen avatar follows that recording.",
    videoLabel: "AI UGC ad, 17 seconds",
    caption:
      "Why the voice comes from a separate tool: HeyGen mispronounces brand names in Serbian, so I make the voice-over in ElevenLabs and use HeyGen only for the avatar. This is a sample concept, not a published ad. The watermark comes from a free account. The ad itself is in Serbian.",
  },
};

export function AiUgcPage({ lang }: { lang: Lang }) {
  const t = aiUgcCopy[lang];
  return (
    <>
      <ProjectHeading
        description={t.description}
        eyebrow={t.eyebrow}
        lang={lang}
        title={t.title}
      />
      <section className="section project-video-section">
        <div className="page-wrap">
          <video
            aria-label={t.videoLabel}
            className="project-video project-video--vertical"
            controls
            playsInline
            poster="/videos/ai-ugc-reklama-poster.jpg"
            preload="metadata"
          >
            <source src="/videos/ai-ugc-reklama.mp4" type="video/mp4" />
            {noVideo[lang]}
          </video>
          <p className="project-video-caption">{t.caption}</p>
        </div>
      </section>
    </>
  );
}
