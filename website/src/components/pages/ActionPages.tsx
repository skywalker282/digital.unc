import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type ActionPageProps = {
  kind: "youth" | "women";
  prefix: string;
};

export function ActionPage({ kind, prefix }: ActionPageProps) {
  const isYouth = kind === "youth";
  const title = isYouth
    ? "La jeunesse, moteur de transformation et de prospérité nationale."
    : "Les femmes, bâtisseuses de la patrie.";
  const image = isYouth
    ? "/images/youth/young-entrepreneurs.jpg"
    : "/images/women/women-entrepreneurs.jpg";
  const intro = isYouth
    ? "Les jeunes sont des producteurs d’idées, d’emplois et de solutions. L’ambition nationale consiste à rendre visibles leurs talents, à développer leurs compétences et à faciliter l’accès à l’économie réelle."
    : "Investir dans les femmes, c’est renforcer les ménages, les entreprises, les coopératives et les communautés. L’engagement porte sur l’accès aux compétences, au financement, aux marchés et aux responsabilités.";
  const chapters = isYouth
    ? [
        ["01","Entreprendre","Transformer une idée en projet viable, accessible au marché et capable de créer de l’emploi.","/images/youth/young-entrepreneurs.jpg"],
        ["02","Se former","Développer les métiers techniques, numériques, agricoles, industriels et administratifs.","/images/development/technology.jpg"],
        ["03","Innover","Faire de la recherche, du numérique et de la créativité des outils de transformation locale.","/images/development/technology.jpg"],
        ["04","Prendre sa place","Conforter le leadership des jeunes dans les partis, les entreprises, les universités et les territoires.","/images/activities/conference.jpg"],
      ]
    : [
        ["01","Entreprises dirigées par les femmes","Soutenir l’activité commerciale, industrielle, agricole et digitale portée par les femmes.","/images/women/women-entrepreneurs.jpg"],
        ["02","Accès aux opportunités","Promouvoir des mécanismes lisibles permettant aux projets, entreprises et coopératives d’accéder aux ressources.","/images/development/agriculture.jpg"],
        ["03","Leadership","Renforcer la présence des femmes dans les instances publiques, économiques et communautaires.","/images/activities/congress.jpg"],
        ["04","Formation","Développer les compétences professionnelles, entrepreneuriales et numériques sur tout le territoire.","/images/development/technology.jpg"],
      ];

  return (
    <main className={`action-experience ${kind}-experience`}>
      <section className="action-hero">
        <Image src={image} alt={title} fill priority sizes="100vw"/>
        <div className="action-hero-shade"/>
        <div className="action-hero-mark">{isYouth ? "JEUNESSE" : "FEMMES"}</div>
        <div className="container action-hero-inner">
          <div className="action-kicker"><span/> Nos actions / {isYouth ? "Jeunesse" : "Femmes"}</div>
          <h1>{title}</h1>
          <Link href={`${prefix}/rejoindre`} className="button button-primary">S’engager <ArrowRight size={18}/></Link>
          <span className="action-hero-note">Photographie d’illustration</span>
        </div>
      </section>
      <section className="action-manifesto">
        <div className="container action-manifesto-grid">
          <div className="action-section-no">01 <span>Notre conviction</span></div>
          <h2>{isYouth ? "Transformer le potentiel en opportunités." : "Reconnaître, accompagner et valoriser les initiatives."}</h2>
          <p>{intro}</p>
        </div>
      </section>
      <section className="action-chapters">
        <div className="container">
          {chapters.map(([number,label,text,chapterImage],index) => (
            <article className={`action-chapter ${index % 2 ? "action-chapter-alt" : ""}`} key={number}>
              <div className="action-chapter-image">
                <Image src={chapterImage} alt={label} fill sizes="(max-width:800px) 100vw, 48vw"/>
                <span className="action-chapter-number">{number}</span>
                <span className="action-chapter-note">Photographie d’illustration</span>
              </div>
              <div className="action-chapter-copy">
                <small>Chapitre {number}</small>
                <h3>{label}</h3>
                <p>{text}</p>
                <Link href={`${prefix}/contact`} className="text-link">Découvrir <ArrowRight size={16}/></Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="action-commitment">
        <div className="container action-commitment-grid">
          <div><small>Notre engagement</small><h2>{isYouth ? "Donner aux jeunes les moyens d’agir." : "Faire de la réussite des femmes une force nationale."}</h2></div>
          <div><p>{isYouth ? "Former, relier et donner accès aux compétences professionnelles, au financement des idées et aux réseaux économiques." : "Développer les compétences, l’accès aux opportunités, l’indépendance économique et la représentation responsable."}</p><Link href={`${prefix}/rejoindre`} className="button button-white">Rejoindre l’UNC <ArrowRight size={18}/></Link></div>
        </div>
      </section>
    </main>
  );
}

export function DevelopmentPage({ prefix }: { prefix: string }) {
  const priorities = [
    ["01","Agriculture","Renforcer la production, les coopératives, la transformation et l’accès aux marchés.","Produire"],
    ["02","Industrie locale","Transformer davantage de ressources sur place et élargir les possibilités d’emploi.","Transformer"],
    ["03","Infrastructures","Mieux relier les territoires aux services essentiels, à l’énergie et aux échanges.","Connecter"],
    ["04","Innovation numérique","Mettre les outils numériques au service des compétences, des entreprises et des services publics.","Innover"],
  ];
  const valueChain = [
    ["01","Ressources","Valoriser les savoir-faire et les ressources des territoires."],
    ["02","Transformation","Faire grandir les activités et la production locales."],
    ["03","Accès au marché","Faciliter les échanges entre producteurs, entreprises et consommateurs."],
    ["04","Emplois durables","Faire de l’activité économique une source d’opportunités."],
  ];

  return (
    <main className="development-atlas">
      <section className="development-atlas-hero">
        <div className="container development-atlas-hero-grid">
          <div className="development-atlas-copy">
            <div className="development-atlas-kicker"><span/> Nos actions <b>/</b> Développement</div>
            <p className="development-atlas-label">Un projet pour l’économie réelle</p>
            <h1>Faire grandir<br/><em>l’économie réelle.</em></h1>
            <p className="development-atlas-intro">
              Produire, transformer et relier les territoires : des leviers pour
              élargir les possibilités de prospérité et d’emploi.
            </p>
            <div className="development-atlas-actions">
              <Link href="#priorites" className="button button-primary">Explorer nos priorités <ArrowRight size={17}/></Link>
              <Link href={`${prefix}/rejoindre`} className="development-atlas-secondary">S’engager dans le mouvement <ArrowRight size={16}/></Link>
            </div>
            <div className="development-atlas-signature">
              <span>Une ambition nationale</span>
              <span>Des réponses ancrées dans les territoires</span>
            </div>
          </div>
          <figure className="development-atlas-image">
            <Image
              src="/images/development/agriculture.jpg"
              alt="Rizières dans la plaine de la Ruzizi en République démocratique du Congo"
              fill
              priority
              sizes="(max-width: 800px) 100vw, 50vw"
            />
            <span className="development-atlas-image-index">01 <small>/ 04</small></span>
            <figcaption>Photographie d’illustration · Agriculture</figcaption>
          </figure>
        </div>
        <div className="development-atlas-ribbon" aria-label="Produire, transformer, connecter, innover">
          <span>Produire</span><i>—</i><span>Transformer</span><i>—</i><span>Connecter</span><i>—</i><span>Innover</span>
        </div>
      </section>

      <section className="development-priorities" id="priorites">
        <div className="container">
          <div className="development-priorities-heading">
            <div className="development-atlas-index">01 / Les priorités</div>
            <h2>Quatre leviers.<br/><em>Un même horizon.</em></h2>
            <p>
              Une économie plus forte se construit en soutenant la production,
              les capacités locales et les liens entre les territoires.
            </p>
          </div>
          <div className="development-priority-list">
            {priorities.map(([number,title,text,verb]) => (
              <article key={number}>
                <span className="development-priority-number">{number}</span>
                <div><small>{verb}</small><h3>{title}</h3></div>
                <p>{text}</p>
                <ArrowRight aria-hidden="true" size={18}/>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="development-transformation">
        <div className="development-transformation-image">
          <Image
            src="/images/development/technology.jpg"
            alt="Centre-ville de Lubumbashi en République démocratique du Congo"
            fill
            sizes="(max-width: 800px) 100vw, 54vw"
          />
          <span>Photographie d’illustration · Innovation</span>
        </div>
        <div className="development-transformation-copy">
          <div className="development-atlas-index">02 / De la ressource à la valeur</div>
          <h2>La prospérité se construit au plus près des territoires.</h2>
          <p>
            Des infrastructures utiles, des entreprises qui transforment localement
            et des compétences accessibles peuvent rapprocher les ressources des
            opportunités.
          </p>
          <Link href={`${prefix}/structures`} className="development-atlas-secondary">
            Explorer les structures territoriales <ArrowRight size={16}/>
          </Link>
          <span className="development-transformation-mark">RDC</span>
        </div>
      </section>

      <section className="development-value-chain">
        <div className="container">
          <div className="development-value-chain-heading">
            <div className="development-atlas-index">03 / Notre approche</div>
            <h2>De la ressource<br/>à l’opportunité.</h2>
          </div>
          <div className="development-value-chain-list">
            {valueChain.map(([number,title,text]) => (
              <article key={number}>
                <span>{number}</span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="development-atlas-cta">
        <div className="container development-atlas-cta-inner">
          <div>
            <span>Construire le progrès, partout</span>
            <h2>Le développement commence par l’action.</h2>
          </div>
          <div className="development-atlas-cta-actions">
            <Link href={`${prefix}/rejoindre`} className="button button-white">Rejoindre l’UNC <ArrowRight size={18}/></Link>
            <Link href={`${prefix}/structures`} className="development-atlas-cta-link">Voir les territoires <ArrowRight size={16}/></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
