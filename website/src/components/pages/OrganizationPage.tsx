"use client";

import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { getPoliticalPageTranslations } from "@/i18n/politicalPages";
import { isLocale, type Locale } from "@/i18n/config";

const organs = [
  {
    number: "01",
    image: "/images/activities/congress.jpg",
  },
  {
    number: "02",
    image: "/images/activities/conference.jpg",
  },
  {
    number: "03",
    image: "/images/leadership/vital-kamerhe-president.png",
  },
  {
    number: "04",
    image: "/images/history/history-hero.jpeg",
  },
  {
    number: "05",
    image: "/images/activities/conference.jpg",
  },
  {
    number: "06",
    image: "/images/development/technology.jpg",
  },
];

export function OrganizationPage({ locale }: { locale?: Locale } = {}) {
  const pathname = usePathname();
  const pathLocale = pathname.split("/")[1];
  const activeLocale = locale ?? (isLocale(pathLocale) ? pathLocale : "fr");
  const t = getPoliticalPageTranslations(activeLocale).organization;

  return (
    <main className="organs-page">
      <section className="organs-hero">
        <div className="container organs-hero-content">
          <div className="organs-hero-copy">
            <span>{t.brand}</span>
            <h1>{t.title}<br/><em>{t.titleEmphasis}</em></h1>
            <p>{t.intro}</p>
          </div>
          <div className="organs-hero-stamp" aria-label={t.stampLabel}>
            <span>{t.stampTop}</span><strong>06</strong><span>{t.stampBottom}</span>
            <ArrowDownRight aria-hidden="true"/>
          </div>
        </div>
        <div className="organs-hero-ring organs-hero-ring-one" aria-hidden="true"/>
        <div className="organs-hero-ring organs-hero-ring-two" aria-hidden="true"/>
      </section>
      <section className="container organs-section">
        <div className="organs-section-heading">
          <span>{t.sectionTitle}</span>
          <p>{t.sectionNote}</p>
        </div>
        <div className="organs-grid">
          {organs.map((organ, index) => (
            <article className="organ-card" key={organ.number}>
              <div className="organ-card-image">
                <Image src={organ.image} alt={t.organs[index].imageAlt} fill sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"/>
                <span className="organ-card-image-wash"/>
                <span className="organ-card-number">{organ.number}</span>
              </div>
              <div className="organ-card-content">
                <span>{t.organs[index].role}</span>
                <h2>{t.organs[index].name}</h2>
                <p>{t.organs[index].description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
