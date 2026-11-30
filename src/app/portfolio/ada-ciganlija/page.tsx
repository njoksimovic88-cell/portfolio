import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { adaCiganlijaGallery } from "@/lib/site-data";

export const metadata = pageMetadata({
  title: "Ada Ciganlija iz vazduha | Portfolio",
  shareTitle: "Ada Ciganlija iz vazduha — Nemanja Joksimović",
  description:
    "Galerija fotografija Ade Ciganlije snimljenih iz vazduha.",
  path: "/portfolio/ada-ciganlija",
});

export default function AdaCiganlijaPage() {
  return (
    <>
      <section className="page-hero">
        <div className="page-wrap page-heading project-heading">
          <Link className="text-link project-back-link" href="/portfolio">
            <span aria-hidden="true">←</span> Nazad na portfolio
          </Link>
          <p className="eyebrow">Dron · Fotografija</p>
          <h1>Ada Ciganlija iz vazduha</h1>
          <p className="page-heading__description">
            Pogledi iz vazduha na čamce i marinu na Adi Ciganliji.
          </p>
        </div>
      </section>
      <section className="section project-gallery-section">
        <div className="page-wrap project-gallery">
          {adaCiganlijaGallery.map((image, index) => (
            <figure className="project-gallery__item" key={image.src}>
              <Image
                alt={image.alt}
                className="project-gallery__image"
                fill
                loading={index === 0 ? "eager" : "lazy"}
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
