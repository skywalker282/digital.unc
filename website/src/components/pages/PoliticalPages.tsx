"use client";

import { useMemo, useState } from "react";
import { Mail, MapPin } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { provinces } from "@/data/provinces";
import { getPoliticalPageTranslations } from "@/i18n/politicalPages";
import { isLocale, type Locale } from "@/i18n/config";

const representationTypes = [
  { id: "senators" },
  { id: "deputiesNational" },
  { id: "deputiesProvincial" },
  { id: "councillors" },
] as const;

const sampleRepresentationCounts = [
  [3, 8, 24, 14], [4, 12, 32, 18], [4, 14, 44, 26], [3, 10, 28, 16],
  [3, 8, 24, 14], [4, 12, 36, 20], [4, 16, 48, 28], [4, 12, 36, 20],
  [4, 12, 36, 20], [4, 16, 52, 30], [4, 14, 44, 26], [3, 10, 28, 16],
  [4, 14, 40, 24], [3, 10, 28, 16], [4, 12, 36, 20], [3, 8, 24, 14],
  [3, 8, 24, 14], [3, 8, 24, 14], [4, 14, 44, 26], [3, 8, 24, 14],
  [3, 10, 28, 16], [4, 12, 36, 20], [3, 8, 24, 14], [3, 10, 28, 16],
  [4, 12, 36, 20], [3, 8, 24, 14],
] as const;

export function ElectedOfficialsPage({ locale = "fr" }: { locale?: Locale }) {
  const t = getPoliticalPageTranslations(locale).elected;
  const [selectedType, setSelectedType] = useState<(typeof representationTypes)[number]["id"]>("senators");
  const selectedIndex = representationTypes.findIndex((type) => type.id === selectedType);
  const total = useMemo(
    () => sampleRepresentationCounts.reduce((sum, counts) => sum + counts[selectedIndex], 0),
    [selectedIndex],
  );

  return (
    <main className="elected-page">
      <section className="elected-hero">
        <div className="container elected-hero-content">
          <span className="elected-eyebrow">{t.eyebrow}</span>
          <h1>{t.title}<br/><em>{t.titleEmphasis}</em></h1>
          <p>{t.intro}</p>
          <span className="elected-hero-mark" aria-hidden="true">26</span>
        </div>
      </section>
      <section className="container elected-dashboard">
        <div className="elected-demo-note">{t.demo}</div>
        <div className="elected-summary">
          <div>
            <span>{t.selectedCategory}</span>
            <h2>{t.types[selectedIndex]}</h2>
          </div>
          <div className="elected-total"><b>{total}</b><span>{t.seats}</span></div>
        </div>
        <div className="elected-type-selector" role="group" aria-label={t.categoryLabel}>
          {representationTypes.map((type, index) => (
            <button
              key={type.id}
              type="button"
              aria-pressed={selectedType === type.id}
              className={selectedType === type.id ? "is-selected" : ""}
              onClick={() => setSelectedType(type.id)}
            >
              {t.types[index]}
            </button>
          ))}
        </div>
        <div className="province-representation-grid">
          {provinces.map((province, index) => (
            <article key={province}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{province}</h3>
              <b>{sampleRepresentationCounts[index][selectedIndex]}</b>
              <small>{t.types[selectedIndex]}</small>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

const specializedBranches = [
  "CES",
  "CONAF",
  "CNJ",
  "CEN",
  "CECOP",
  "CIR",
  "CRS",
  "CMP",
  "EPA",
] as const;

export function SpecializedBranchesPage({ locale }: { locale?: Locale } = {}) {
  const pathname = usePathname();
  const pathLocale = pathname.split("/")[1];
  const activeLocale = locale ?? (isLocale(pathLocale) ? pathLocale : "fr");
  const t = getPoliticalPageTranslations(activeLocale).branches;
  return (
    <main className="specialized-page">
      <section className="specialized-hero">
        <div className="container specialized-hero-content">
          <span>{t.eyebrow}</span>
          <h1>{t.title}<br/><em>{t.titleEmphasis}</em></h1>
          <p>{t.intro}</p>
        </div>
        <div className="specialized-orbit specialized-orbit-one" aria-hidden="true"/>
        <div className="specialized-orbit specialized-orbit-two" aria-hidden="true"/>
      </section>
      <section className="container specialized-grid-section">
        <div className="specialized-grid-heading">
          <span>{t.sectionTitle}</span>
          <p>{t.sectionNote}</p>
        </div>
        <div className="specialized-grid">
          {specializedBranches.map((acronym, index) => (
            <article key={acronym}>
              <div className="specialized-card-top"><span>{String(index + 1).padStart(2, "0")}</span><b>{acronym}</b></div>
              <h2>{t.names[index]}</h2>
              <p>{t.descriptions[index]}</p>
              <div className="specialized-card-mark" aria-hidden="true"><i/><i/><i/></div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

const diasporaCountries = [
  ["Belgique", "Bruxelles"], ["France", "Paris"], ["Afrique du Sud", "Pretoria"],
  ["États-Unis", "Washington"], ["Canada", "Ottawa"], ["Angola", "Luanda"],
  ["Royaume-Uni", "Londres"], ["Zambie", "Lusaka"], ["Rwanda", "Kigali"],
  ["Congo-Brazzaville", "Brazzaville"],
] as const;

export function InterfederationPage({
  region,
  locale = "fr",
}: {
  region: "rdc" | "diaspora";
  locale?: Locale;
}) {
  const t = getPoliticalPageTranslations(locale).interfederation;
  const [query, setQuery] = useState("");
  const isDiaspora = region === "diaspora";
  const places = useMemo(
    () => isDiaspora
      ? diasporaCountries.map(([name, city]) => ({ name, city }))
      : provinces.map((name) => ({ name, city: "RDC" })),
    [isDiaspora],
  );
  const visiblePlaces = places.filter((place) =>
    `${place.name} ${place.city}`.toLocaleLowerCase("fr").includes(query.toLocaleLowerCase("fr")),
  );

  return (
    <main className="interfederation-page">
      <section className="interfederation-hero">
        <div className="container interfederation-hero-content">
          <span>{t.eyebrow}</span>
          <h1>{t.title}<br/><em>{isDiaspora ? t.titleDiaspora : t.titleRdc}</em></h1>
          <p>{isDiaspora ? t.introDiaspora : t.introRdc}</p>
          <div className="interfederation-switch">
            <Link href={`/${locale}/interfederations/rdc`} aria-current={!isDiaspora ? "page" : undefined}>{t.linkRdc}</Link>
            <Link href={`/${locale}/interfederations/diaspora`} aria-current={isDiaspora ? "page" : undefined}>{t.linkDiaspora}</Link>
          </div>
          <div className="interfederation-hero-emblem" aria-hidden="true">{isDiaspora ? t.worldLabel : "RDC"}</div>
        </div>
      </section>
      <section className="container interfederation-directory">
        <div className="interfederation-directory-head">
          <div>
            <span>{isDiaspora ? t.diasporaCount.replace("{count}", String(diasporaCountries.length)) : t.provinceCount}</span>
            <h2>{isDiaspora ? t.diasporaHeading : t.provinceHeading}</h2>
          </div>
          <label className="interfederation-search">
            <MapPin size={17}/>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={isDiaspora ? t.searchCountry : t.searchProvince}
              aria-label={isDiaspora ? t.searchCountry : t.searchProvince}
            />
          </label>
        </div>
        <p className="interfederation-demo-note">{t.demoNote}</p>
        <div className="interfederation-grid">
          {visiblePlaces.map((place, index) => (
            <article key={place.name}>
              <div className="interfederation-card-top"><span>{String(index + 1).padStart(2, "0")}</span><MapPin size={18}/></div>
              <h3>{place.name}</h3>
              <p>{place.city}</p>
              <div className="interfederation-contact">
                <Mail aria-hidden="true" size={15}/>
                <span>{t.coordination}<br/><small>coordination-{String(index + 1).padStart(2, "0")}@example.org · {t.example}</small></span>
              </div>
              <span className="interfederation-card-orbit" aria-hidden="true"/>
            </article>
          ))}
          {visiblePlaces.length === 0 && <p className="interfederation-empty">{t.empty}</p>}
        </div>
      </section>
    </main>
  );
}
