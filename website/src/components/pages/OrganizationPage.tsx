import Image from "next/image";
import { ArrowDownRight } from "lucide-react";

const organs = [
  {
    number: "01",
    name: "Le Congrès",
    role: "Instance souveraine",
    description: "Le grand rendez-vous des membres pour délibérer sur les orientations et la vie du parti.",
    image: "/images/activities/congress.jpg",
    imageAlt: "Salle de réunion au Palais du Peuple, photographie d’illustration",
  },
  {
    number: "02",
    name: "La Direction Politique Nationale",
    role: "Coordination nationale",
    description: "Un espace de coordination politique pour porter les orientations du mouvement à l’échelle nationale.",
    image: "/images/activities/conference.jpg",
    imageAlt: "Séance institutionnelle en République démocratique du Congo, photographie d’illustration",
  },
  {
    number: "03",
    name: "Le Président National",
    role: "Direction du parti",
    description: "La présidence incarne la représentation et l’impulsion politique de l’Union pour la Nation Congolaise.",
    image: "/images/leadership/vital-kamerhe.png",
    imageAlt: "Portrait de Vital Kamerhe, président national de l’UNC",
  },
  {
    number: "04",
    name: "Le Conseil National",
    role: "Délibération et suivi",
    description: "Le Conseil accompagne les décisions et relie les orientations nationales aux structures du parti.",
    image: "/images/history/history-hero.jpg",
    imageAlt: "Palais du Peuple à Kinshasa, photographie d’illustration",
  },
  {
    number: "05",
    name: "Le Secrétariat Politique National",
    role: "Organisation et exécution",
    description: "Le Secrétariat coordonne l’organisation politique et la mise en œuvre des décisions.",
    image: "/images/activities/conference.jpg",
    imageAlt: "Réunion institutionnelle, photographie d’illustration",
  },
  {
    number: "06",
    name: "L’Inspection Générale",
    role: "Contrôle et conformité",
    description: "Une instance de contrôle qui contribue à la régularité et au suivi des activités du parti.",
    image: "/images/development/technology.jpg",
    imageAlt: "Outils numériques, photographie d’illustration",
  },
];

export function OrganizationPage() {
  return (
    <main className="organs-page">
      <section className="organs-hero">
        <div className="container organs-hero-content">
          <div className="organs-hero-copy">
            <span>Union pour la Nation Congolaise · Organisation</span>
            <h1>Six organes.<br/><em>Une même ambition.</em></h1>
            <p>Les instances nationales structurent la réflexion, la direction et l’action de l’UNC.</p>
          </div>
          <div className="organs-hero-stamp" aria-label="Six organes">
            <span>Instances</span><strong>06</strong><span>nationales</span>
            <ArrowDownRight aria-hidden="true"/>
          </div>
        </div>
        <div className="organs-hero-ring organs-hero-ring-one" aria-hidden="true"/>
        <div className="organs-hero-ring organs-hero-ring-two" aria-hidden="true"/>
      </section>
      <section className="container organs-section">
        <div className="organs-section-heading">
          <span>Les instances</span>
          <p>Descriptions synthétiques et photographies d’illustration, à confirmer auprès des instances.</p>
        </div>
        <div className="organs-grid">
          {organs.map((organ) => (
            <article className="organ-card" key={organ.number}>
              <div className="organ-card-image">
                <Image src={organ.image} alt={organ.imageAlt} fill sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"/>
                <span className="organ-card-image-wash"/>
                <span className="organ-card-number">{organ.number}</span>
              </div>
              <div className="organ-card-content">
                <span>{organ.role}</span>
                <h2>{organ.name}</h2>
                <p>{organ.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
