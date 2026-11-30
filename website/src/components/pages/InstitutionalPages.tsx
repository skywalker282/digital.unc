import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteUrl } from "@/lib/site";

type InstitutionalCopy = {
  heading: string;
  paragraphs: string[];
  showSiteLink?: boolean;
};

const institutionalCopyBySlug: Record<string, InstitutionalCopy> = {
  "projet-de-societe": {
    heading: "Une ambition nationale, des réponses concrètes.",
    paragraphs: [
      "Le projet de société de l’UNC s’appuie sur l’unité nationale, la compétence, le travail productif et la justice sociale.",
      "Il relie les priorités nationales aux réalités des territoires et place les citoyens au cœur de la réflexion sur l’avenir commun.",
    ],
  },
  "mentions-legales": {
    heading: "Les informations essentielles sur l’éditeur du site.",
    paragraphs: [
      "Éditeur du site : Union pour la Nation Congolaise — Secrétariat général.",
      "Le domaine affiché est unc.cd. Les coordonnées postales, le directeur de publication et l’hébergeur doivent être confirmés avant la publication définitive des mentions légales.",
    ],
    showSiteLink: true,
  },
  "politique-de-confidentialite": {
    heading: "La transparence comme principe de confiance.",
    paragraphs: [
      "Les formulaires de contact et d’adhésion ne permettent l’envoi que si une URL de réception est configurée. Sans cette URL, les champs et boutons sont désactivés et aucune information n’est recueillie. Lorsqu’un canal est activé, les informations saisies lui sont transmises pour traiter la demande.",
      "La recherche utilise un terme dans l’adresse de la page. Évitez d’y saisir des informations personnelles ou confidentielles.",
      "Les modalités de traitement et de conservation doivent être précisées par le responsable du service de réception avant l’activation des formulaires.",
    ],
  },
  accessibilite: {
    heading: "Un site pensé pour être accessible à toutes et à tous.",
    paragraphs: [
      "L’accessibilité numérique facilite l’accès aux informations et aux services pour l’ensemble des visiteurs.",
      "Si vous rencontrez une difficulté d’accès ou de navigation, signalez-la afin que l’équipe puisse en prendre connaissance.",
    ],
  },
};

const defaultInstitutionalCopy: InstitutionalCopy = {
  heading: "Une orientation claire pour l’action publique.",
  paragraphs: [
    "L’Union pour la Nation Congolaise rassemble les citoyens autour de la compétence, du travail productif, de la solidarité nationale et du progrès social.",
    "Les priorités nationales gagnent à être construites dans le dialogue, avec les territoires et au service de chaque Congolais.",
  ],
};

export function AgendaPage() {
  const formats = [
    ["01","Rencontres nationales","Des temps d’échange consacrés aux grandes priorités et orientations du mouvement."],
    ["02","Dialogues territoriaux","Des échanges de proximité autour des réalités, des besoins et des initiatives locales."],
    ["03","Rendez-vous institutionnels","Les activités et prises de parole publiques annoncées par les instances nationales."],
  ];
  return (
    <section className="container agenda-page">
      <div className="agenda-page-intro">
        <div><span>Agenda institutionnel</span><h2>Se rencontrer.<br/><em>Avancer ensemble.</em></h2></div>
        <p>Les rendez-vous de l&apos;UNC sont des espaces de dialogue, de mobilisation et de réflexion sur l&apos;avenir du pays. Les dates et lieux sont communiqués après confirmation officielle.</p>
        <div className="agenda-page-stamp" aria-hidden="true">RDC</div>
      </div>
      <div className="agenda-format-heading"><span>Les formats de rencontre</span><p>Un calendrier vérifié sera publié ici dès que les prochaines activités seront confirmées.</p></div>
      <div className="agenda-list">{formats.map(([number,title,description])=>(
        <article key={number}>
          <span className="agenda-event-number">{number}</span>
          <div className="agenda-event-copy"><h3>{title}</h3><p>{description}</p></div>
          <ArrowRight className="agenda-event-mark" aria-hidden="true" size={19}/>
        </article>
      ))}</div>
    </section>
  );
}

export function ResourcesPage() {
  const documents = [
    ["Textes statutaires","Statuts, règlements et textes de référence."],
    ["Projet de société","Orientations et propositions pour l'avenir national."],
    ["Déclarations publiques","Communiqués et prises de position institutionnelles."],
    ["Résolutions politiques","Décisions et orientations adoptées par les instances."],
    ["Rapports d’activité","Bilans et documents de redevabilité publique."],
  ];
  return (
    <section className="container resources-page">
      <div className="resources-page-intro">
        <div><span>Repères documentaires</span><h2>Des idées aux textes de référence.</h2><p>Les documents sont présentés avec leur référence institutionnelle lorsqu&apos;ils sont publiés et validés.</p></div>
        <div className="resources-emblem" aria-hidden="true"><span>UNC</span><i/></div>
      </div>
      <div className="document-list">{documents.map(([document,description],index)=>(
        <article key={document}>
          <b>{String(index + 1).padStart(2,"0")}</b>
          <div><span>Nature du document</span><h2>{document}</h2><p>{description}</p></div>
          <em>Type de contenu</em>
        </article>
      ))}</div>
    </section>
  );
}

export function GenericInstitutionalPage({ slug, prefix }: { slug: string[]; prefix: string }) {
  const title = slug.at(-1) ?? "";
  const content = institutionalCopyBySlug[title] ?? defaultInstitutionalCopy;

  return (
    <main className="container generic-institutional-page">
      <div className="generic-institutional-heading">
        <span>Engagement · Responsabilité · Avenir</span>
        <h2>{content.heading}</h2>
      </div>
      <div className="generic-institutional-copy">
        {content.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {content.showSiteLink && (
          <a className="text-link legal-domain-link" href={siteUrl?.toString() ?? "https://unc.salemcapital.cd"}>
            Visiter unc.cd <ArrowRight size={16}/>
          </a>
        )}
        <Link href={`${prefix}/contact`} className="text-link">Contacter l&apos;UNC <ArrowRight size={16}/></Link>
      </div>
      <div className="generic-institutional-mark" aria-hidden="true">RDC</div>
    </main>
  );
}
