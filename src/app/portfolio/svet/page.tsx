import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { svetGallery } from "@/lib/site-data";

export const metadata = pageMetadata({
  title: "Snimanja širom sveta | Portfolio",
  shareTitle: "Snimanja širom sveta — Nemanja Joksimović",
  description:
    "Fotografije sa radnih putovanja: Njujork, Vašington, Pariz, Glazgov, Kijev, Jerusalim, Nju Delhi, Peking, Šangaj i Kjoto.",
  path: "/portfolio/svet",
});

export default function SvetPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-wrap page-heading project-heading">
          <Link className="text-link project-back-link" href="/portfolio">
            <span aria-hidden="true">←</span> Nazad na portfolio
          </Link>
          <p className="eyebrow">Snimanje · Fotografija</p>
          <h1>Snimanja širom sveta</h1>
          <p className="page-heading__description">
            Posao snimatelja, od uključenja uživo do snimanja na terenu, odveo
            me je u jedanaest gradova na tri kontinenta. Ove fotografije su
            nastale usput, na radnim putovanjima.
          </p>
        </div>
      </section>
      <section className="section project-gallery-section">
        <div className="page-wrap project-gallery">
          {svetGallery.map((image, index) => (
            <figure className="project-gallery__item" key={image.src}>
              <Image
                alt={image.alt}
                className="project-gallery__image"
                fill
                loading={index < 3 ? "eager" : "lazy"}
                sizes="(max-width: 680px) 100vw, (max-width: 1000px) 50vw, 33vw"
                src={image.src}
              />
              <figcaption>{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
