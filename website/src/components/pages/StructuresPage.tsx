"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ArrowDownRight, ArrowRight, MapPin, Search } from "lucide-react";
import { provinces } from "@/data/provinces";

const structureLevels = [
  ["01", "National", "Coordination générale et orientations nationales"],
  ["02", "Inter-fédérations", "Coordination des structures provinciales"],
  ["03", "Fédérations", "Organisation territoriale provinciale"],
  ["04", "Sous-fédérations", "Relais des activités locales"],
  ["05", "Sections & cellules", "Ancrage de proximité et mobilisation"],
  ["06", "Diaspora", "Communautés congolaises à l’étranger"],
];

export function StructuresPage() {
  const [query, setQuery] = useState("");
  const [selectedProvince, setSelectedProvince] = useState("Kinshasa");

  const filteredProvinces = useMemo(
    () => provinces.filter((province) => province.toLocaleLowerCase("fr").includes(query.toLocaleLowerCase("fr"))),
    [query],
  );

  return (
    <main className="structures-experience">
      <section className="structures-hero">
        <div className="structures-hero-grid"/>
        <div className="container structures-hero-content">
          <div className="structures-eyebrow"><span/> Organisation territoriale</div>
          <div className="structures-hero-title">
            <div>
              <p>Un mouvement national.<br/>Des réalités locales.</p>
              <h1>Présents sur<br/><em>tout le territoire.</em></h1>
            </div>
            <div className="structures-stat">
              <b>26</b>
              <span>provinces<br/>en RDC</span>
              <ArrowDownRight aria-hidden="true"/>
            </div>
          </div>
          <div className="structures-hero-bottom">
            <span>Du siège national aux communautés de la diaspora</span>
            <a href="#annuaire">Explorer les provinces <ArrowRight size={16}/></a>
          </div>
        </div>
      </section>

      <section className="structures-map-section">
        <div className="container structures-map-layout">
          <div className="structures-map-intro">
            <span className="structures-index">01 / Le territoire</span>
            <h2>Une nation,<br/><em>26 provinces.</em></h2>
            <p>Découvrez le découpage provincial de la République démocratique du Congo et explorez les structures territoriales de l’UNC.</p>
            <div className="structures-selected">
              <MapPin size={16}/>
              <div><small>Province sélectionnée</small><strong>{selectedProvince}</strong></div>
            </div>
          </div>
          <figure className="structures-map-figure">
            <div className="structures-map-art">
              <div className="map-coordinate map-coordinate-top">RDC · 26 PROVINCES</div>
              <Image
                src="/images/structures/dr-congo-provinces.svg"
                alt="Carte administrative vierge des 26 provinces de la République démocratique du Congo"
                fill
                sizes="(max-width: 820px) 100vw, 58vw"
                unoptimized
              />
              <div className="map-coordinate map-coordinate-bottom">RÉPUBLIQUE DÉMOCRATIQUE DU CONGO</div>
            </div>
            <figcaption>
              <span>Carte : Afrogindahood / NordNordWest · CC BY-SA 4.0</span>
              <a href="https://commons.wikimedia.org/wiki/File:DR_Congo_Provinces_Blank.svg" target="_blank" rel="noreferrer">Détails de la licence</a>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="structures-directory" id="annuaire">
        <div className="container">
          <div className="structures-directory-head">
            <div>
              <span className="structures-index">02 / Annuaire territorial</span>
              <h2>Choisir une province.</h2>
            </div>
            <label className="province-search">
              <Search size={17}/>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Rechercher une province"
                aria-label="Rechercher une province"
              />
            </label>
          </div>
          <div className="province-directory">
            <div className="province-directory-list" aria-label="Liste des provinces">
              {filteredProvinces.map((province, index) => (
                <button
                  type="button"
                  className={selectedProvince === province ? "selected" : ""}
                  key={province}
                  onClick={() => setSelectedProvince(province)}
                  aria-pressed={selectedProvince === province}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {province}
                  <ArrowRight size={15}/>
                </button>
              ))}
              {filteredProvinces.length === 0 && <p className="province-empty">Aucune province ne correspond à cette recherche.</p>}
            </div>
            <aside className="province-note">
              <span>Répertoire provincial</span>
              <h3>{selectedProvince}</h3>
              <p>Les responsables, coordonnées et activités locales apparaîtront ici lorsqu’ils auront été confirmés par les instances compétentes.</p>
              <div className="province-note-rule"/>
              <small>Information territoriale</small>
            </aside>
          </div>
        </div>
      </section>

      <section className="structures-levels">
        <div className="container">
          <div className="structures-levels-heading">
            <span className="structures-index">03 / Notre organisation</span>
            <h2>Une structure à chaque échelle.</h2>
            <p>Un réseau qui relie les organes nationaux aux territoires, aux communautés et aux Congolais de la diaspora.</p>
          </div>
          <div className="structures-level-list">
            {structureLevels.map(([number, title, description]) => (
              <article key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <ArrowRight aria-hidden="true"/>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
