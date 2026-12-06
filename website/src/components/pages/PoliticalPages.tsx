"use client";

import { useMemo, useState } from "react";
import { Mail, MapPin } from "lucide-react";
import Link from "next/link";
import { provinces } from "@/data/provinces";
import { getMessages } from "@/i18n/messages";
import type { Locale } from "@/i18n/config";

const representationTypes = [
  { id: "senators", label: "Sénateurs" },
  { id: "deputiesNational", label: "Députés nationaux" },
  { id: "deputiesProvincial", label: "Députées provinciales" },
  { id: "councillors", label: "Conseillers communaux" },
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
  const t = getMessages(locale);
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
          <span className="elected-eyebrow">Représentation nationale · RDC</span>
          <h1>Nos élus,<br/><em>au service du pays.</em></h1>
          <p>Retrouvez les chiffres de représentation par province, sans données nominatives.</p>
          <span className="elected-hero-mark" aria-hidden="true">26</span>
        </div>
      </section>
      <section className="container elected-dashboard">
        <div className="elected-demo-note">Chiffres de démonstration · à remplacer par les données officielles</div>
        <div className="elected-summary">
          <div>
            <span>Catégorie sélectionnée</span>
            <h2>{representationTypes[selectedIndex].label}</h2>
          </div>
          <div className="elected-total"><b>{total}</b><span>sièges indicatifs</span></div>
        </div>
        <div className="elected-type-selector" role="group" aria-label="Catégorie de représentation">
          {representationTypes.map((type) => (
            <button
              key={type.id}
              type="button"
              aria-pressed={selectedType === type.id}
              className={selectedType === type.id ? "is-selected" : ""}
              onClick={() => setSelectedType(type.id)}
            >
              {type.label}
            </button>
          ))}
        </div>
        <div className="province-representation-grid">
          {provinces.map((province, index) => (
            <article key={province}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{province}</h3>
              <b>{sampleRepresentationCounts[index][selectedIndex]}</b>
              <small>{representationTypes[selectedIndex].label}</small>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

const specializedBranches = [
  ["CES", "Cellule d’Études et de Stratégies", "Études, analyse et réflexion stratégique."],
  ["CONAF", "Comité National des Femmes", "Engagement et représentation des femmes."],
  ["CNJ", "Comité National des Jeunes", "Participation et initiatives de la jeunesse."],
  ["CEN", "Centrale Électorale Nationale", "Coordination des activités électorales."],
  ["CECOP", "Cellule de Communication et de Publication", "Communication et diffusion des publications."],
  ["CIR", "Cellule d’Implantation et de Recrutement", "Implantation territoriale et accueil des membres."],
  ["CRS", "Cellule de Relation avec la Société civile", "Dialogue avec les organisations de la société civile."],
  ["CMP", "Commission de Mobilisation et de Propagande", "Mobilisation et diffusion des idées du parti."],
  ["EPA", "École du Parti", "Formation politique et transmission des valeurs."],
] as const;

export function SpecializedBranchesPage() {
  return (
    <main className="specialized-page">
      <section className="specialized-hero">
        <div className="container specialized-hero-content">
          <span>Compétences · Engagement · Action</span>
          <h1>Des branches spécialisées,<br/><em>une force collective.</em></h1>
          <p>Neuf structures thématiques mobilisent les expertises et les énergies au sein de l’UNC.</p>
        </div>
        <div className="specialized-orbit specialized-orbit-one" aria-hidden="true"/>
        <div className="specialized-orbit specialized-orbit-two" aria-hidden="true"/>
      </section>
      <section className="container specialized-grid-section">
        <div className="specialized-grid-heading">
          <span>Structures nationales</span>
          <p>Les descriptions résument les missions d’après l’intitulé de chaque structure.</p>
        </div>
        <div className="specialized-grid">
          {specializedBranches.map(([acronym, name, description], index) => (
            <article key={acronym}>
              <div className="specialized-card-top"><span>{String(index + 1).padStart(2, "0")}</span><b>{acronym}</b></div>
              <h2>{name}</h2>
              <p>{description}</p>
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
  const t = getMessages(locale);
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
          <span>Réseau territorial de l’UNC</span>
          <h1>Interfédérations<br/><em>{isDiaspora ? "à travers le monde." : "en République démocratique du Congo."}</em></h1>
          <p>{isDiaspora ? "Les communautés congolaises à l’étranger, réunies au sein d’un réseau de proximité." : "Les provinces, relais de l’engagement et de l’action sur le territoire national."}</p>
          <div className="interfederation-switch">
            <Link href={`/${locale}/interfederations/rdc`} aria-current={!isDiaspora ? "page" : undefined}>Provinces de la RDC</Link>
            <Link href={`/${locale}/interfederations/diaspora`} aria-current={isDiaspora ? "page" : undefined}>Pays de la diaspora</Link>
          </div>
          <div className="interfederation-hero-emblem" aria-hidden="true">{isDiaspora ? "MONDE" : "RDC"}</div>
        </div>
      </section>
      <section className="container interfederation-directory">
        <div className="interfederation-directory-head">
          <div>
            <span>{isDiaspora ? `${diasporaCountries.length} pays de démonstration` : "26 provinces"}</span>
            <h2>{isDiaspora ? "Le réseau de la diaspora." : "Une présence dans chaque province."}</h2>
          </div>
          <label className="interfederation-search">
            <MapPin size={17}/>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={isDiaspora ? "Rechercher un pays" : "Rechercher une province"}
              aria-label={isDiaspora ? "Rechercher un pays" : "Rechercher une province"}
            />
          </label>
        </div>
        <p className="interfederation-demo-note">Données de démonstration · les responsables et coordonnées seront ajoutés après validation.</p>
        <div className="interfederation-grid">
          {visiblePlaces.map((place, index) => (
            <article key={place.name}>
              <div className="interfederation-card-top"><span>{String(index + 1).padStart(2, "0")}</span><MapPin size={18}/></div>
              <h3>{place.name}</h3>
              <p>{place.city}</p>
              <div className="interfederation-contact">
                <Mail aria-hidden="true" size={15}/>
                <span>Coordination à confirmer<br/><small>coordination-{String(index + 1).padStart(2, "0")}@example.org · exemple</small></span>
              </div>
              <span className="interfederation-card-orbit" aria-hidden="true"/>
            </article>
          ))}
          {visiblePlaces.length === 0 && <p className="interfederation-empty">{t("structures.noProvince")}</p>}
        </div>
      </section>
    </main>
  );
}
