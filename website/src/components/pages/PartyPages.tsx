import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { historyEvents } from "@/data/history";

export function PartyOverviewPage({ prefix }: { prefix: string }) {
  const milestones = historyEvents.filter((event) =>
    ["2010", "2018", "2024"].includes(event.year),
  );
  const sections = [
    ["01", "Notre histoire", "Les dates et les étapes qui éclairent notre parcours.", "histoire"],
    ["02", "Notre vision", "Les convictions qui orientent notre projet pour la nation.", "vision"],
    ["03", "Présidence nationale", "La présidence et les responsabilités au sein du parti.", "direction"],
    ["04", "Organisation", "Les structures qui relient le mouvement aux territoires.", "organisation"],
  ];

  return (
    <main className="party-overview">
      <section className="party-overview-hero">
        <div className="party-overview-hero-copy">
          <div className="party-overview-kicker"><span/>Union pour la Nation Congolaise</div>
          <p className="party-overview-label">Le Parti</p>
          <h1>La nation nous unit.<br/><em>L’avenir nous engage.</em></h1>
          <p className="party-overview-lead">
            Un mouvement politique congolais porté par l’unité nationale, la compétence,
            le travail productif et le progrès social.
          </p>
          <div className="party-overview-actions">
            <Link href={`${prefix}/le-parti/histoire`} className="button button-primary">
              Découvrir notre histoire <ArrowRight size={17}/>
            </Link>
            <Link href={`${prefix}/le-parti/vision`} className="party-overview-text-link">
              Nos convictions <ArrowRight size={16}/>
            </Link>
          </div>
          <div className="party-overview-signature">
            <span>Un parti politique congolais</span>
            <span>Fondé en 2010</span>
          </div>
        </div>
        <figure className="party-overview-photo">
          <Image
            src="/images/activities/conference.jpg"
            alt="Session du Sénat congolais à Kinshasa"
            fill
            priority
            sizes="(max-width: 800px) 100vw, 50vw"
          />
          <div className="party-overview-photo-shade"/>
          <div className="party-overview-photo-mark"><span>Depuis</span><strong>2010</strong><span>République démocratique du Congo</span></div>
          <figcaption>Photographie d’illustration</figcaption>
        </figure>
      </section>

      <section className="party-overview-origin">
        <div className="container party-overview-origin-grid">
          <div className="party-overview-date" aria-label="19 juin 2010">
            <span>Reconnaissance officielle</span>
            <strong>19</strong>
            <b>Juin<br/>2010</b>
          </div>
          <div className="party-overview-origin-copy">
            <div className="party-overview-index">01 / Les origines</div>
            <h2>Une ambition nationale, inscrite dans la durée.</h2>
            <p>
              L’Union pour la Nation Congolaise est agréée par l’arrêté ministériel
              n° 111 du 19 juin 2010. Depuis sa fondation, son parcours s’inscrit
              dans la vie politique de la République démocratique du Congo.
            </p>
            <p>
              Son engagement met au cœur du débat public l’unité du pays, la
              responsabilité dans l’action et l’amélioration des conditions de vie.
            </p>
            <Link href={`${prefix}/le-parti/histoire`} className="text-link">
              Lire les repères historiques <ArrowRight size={16}/>
            </Link>
          </div>
        </div>
      </section>

      <section className="party-overview-principles">
        <div className="container">
          <div className="party-overview-principles-heading">
            <div className="party-overview-index">02 / Nos convictions</div>
            <h2>Des principes pour faire avancer le pays.</h2>
            <p>Une vision nationale se construit par des choix lisibles et un engagement partagé.</p>
          </div>
          <div className="party-overview-principles-list">
            <article><span>01</span><h3>Unité nationale</h3><p>Faire de la diversité congolaise une force commune.</p></article>
            <article><span>02</span><h3>Compétence</h3><p>Mettre le mérite, l’éthique et la responsabilité au cœur de l’action.</p></article>
            <article><span>03</span><h3>Travail productif</h3><p>Encourager l’initiative, la création de valeur et le développement des territoires.</p></article>
            <article><span>04</span><h3>Justice sociale</h3><p>Faire du progrès une ambition qui bénéficie à chaque citoyen.</p></article>
          </div>
          <Link href={`${prefix}/le-parti/vision`} className="party-overview-light-link">
            Explorer notre vision <ArrowRight size={16}/>
          </Link>
        </div>
      </section>

      <section className="party-overview-journey">
        <div className="container">
          <div className="party-overview-journey-heading">
            <div>
              <div className="party-overview-index">03 / Notre parcours</div>
              <h2>Des étapes qui comptent.</h2>
            </div>
            <Link href={`${prefix}/le-parti/histoire`} className="text-link">
              Toute l’histoire <ArrowRight size={16}/>
            </Link>
          </div>
          <div className="party-overview-milestones">
            {milestones.map((event) => (
              <article key={event.year}>
                <span>{event.category}</span>
                <strong>{event.year}</strong>
                <h3>{event.title}</h3>
                <p>{event.text}</p>
                <small>Source : {event.source}</small>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="party-overview-pathways">
        <div className="container party-overview-pathways-grid">
          <div className="party-overview-pathways-heading">
            <div className="party-overview-index">04 / Aller plus loin</div>
            <h2>Découvrir le mouvement.</h2>
            <p>Explorez les repères, les idées et les structures qui donnent corps à l’engagement.</p>
          </div>
          <div className="party-overview-pathways-list">
            {sections.map(([number, title, description, slug]) => (
              <Link href={`${prefix}/le-parti/${slug}`} key={slug}>
                <span>{number}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
                <ArrowRight size={19}/>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="party-overview-join">
        <div className="container party-overview-join-inner">
          <div>
            <span>Notre avenir se construit ensemble</span>
            <h2>Faites vivre votre engagement.</h2>
          </div>
          <Link href={`${prefix}/rejoindre`} className="button button-white">
            Rejoindre l’UNC <ArrowRight size={18}/>
          </Link>
        </div>
      </section>
    </main>
  );
}

export function HistoryPage({ prefix }: { prefix: string }) {
  return (
    <main className="history-experience">
      <section className="history-hero">
        <Image src="/images/history/history-hero.jpg" alt="Palais du Peuple à Kinshasa" fill priority sizes="100vw"/>
        <div className="history-hero-shade"/>
        <div className="container history-hero-inner">
          <div className="section-index light">Chronologie / 2010—2024</div>
          <h1>Une trajectoire politique au cœur de la République.</h1>
          <p>Fondée en 2010, l’UNC s’inscrit dans l’histoire institutionnelle contemporaine de la République démocratique du Congo.</p>
        </div>
        <span className="history-hero-caption">Photographie d’illustration</span>
      </section>
      <HistoryOrigins/>
      <HistoryTimeline/>
      <HistoryMilestones/>
      <section className="history-archives">
        <div className="container history-archives-grid">
          <div>
            <span>Archives</span>
            <h2>Une mémoire à organiser.</h2>
            <p>Documents officiels, actes fondateurs, résultats électoraux, résolutions congressuelles et photographies validées constituent les fondations d’une mémoire institutionnelle complète.</p>
          </div>
          <Link href={`${prefix}/ressources`} className="button button-primary">Consulter les ressources <ArrowRight size={18}/></Link>
        </div>
      </section>
    </main>
  );
}

function HistoryOrigins() {
  return (
    <section className="history-opening">
      <div className="container history-opening-grid">
        <aside><span>Notre récit</span><b>Depuis<br/><em>2010</em></b></aside>
        <div>
          <span className="history-label">Les origines</span>
          <h2>Une organisation née pour porter une vision nationale.</h2>
          <p>L’Union pour la Nation Congolaise est un parti politique kino-congolais agréé le 19 juin 2010. Sa trajectoire associe mobilisation citoyenne, participation électorale, responsabilité exécutive et présence parlementaire.</p>
        </div>
        <p className="history-pullquote">Une ambition nationale se construit dans la durée, par l’engagement et la confiance entre les citoyens.</p>
      </div>
    </section>
  );
}

function HistoryTimeline() {
  return (
    <section className="history-timeline-section">
      <div className="container history-timeline-header">
        <div><span>Chronologie documentée</span><h2>Les étapes majeures</h2></div>
        <p>Les faits sont présentés avec leur date publique et une référence vérifiable.</p>
      </div>
      <div className="container history-timeline">
        {historyEvents.map((event,index) => (
          <article key={event.year}>
            <div className="timeline-year"><span>{String(index + 1).padStart(2,"0")}</span><b>{event.year}</b></div>
            <div className="timeline-rule"><i/></div>
            <div className="timeline-content">
              <div className="timeline-meta"><span>{event.category}</span><time>{event.date}</time></div>
              <h3>{event.title}</h3>
              <p>{event.text}</p>
              <cite>Source : {event.source}</cite>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function HistoryMilestones() {
  const milestones = [
    ["01","Mobilisation","Présence politique, participation citoyenne, structures territoriales et engagement de la jeunesse."],
    ["02","Responsabilité","Participation aux responsabilités exécutives et législatives au service de l’intérêt national."],
    ["03","Institution","Organisation interne, compétitions électorales, alliances politiques et transmission des orientations."],
  ];
  return (
    <section className="history-milestones">
      <div className="container">
        <div className="history-milestones-title"><span>Architecture institutionnelle</span><h2>Trois espaces d’action.</h2></div>
        <div className="milestone-columns">{milestones.map(([number,title,text]) => (
          <article key={number}><b>{number}</b><h3>{title}</h3><p>{text}</p></article>
        ))}</div>
      </div>
    </section>
  );
}

export function VisionPage({ prefix }: { prefix: string }) {
  const principles = [
    ["01","Unité nationale","Faire de la diversité congolaise une force politique, culturelle et économique."],
    ["02","Gouvernance compétente","Accorder les responsabilités aux compétences, avec exigence, transparence et reddition des comptes."],
    ["03","Justice sociale","Garantir des opportunités plus équitables pour les citoyens, les territoires et les générations."],
    ["04","Travail productif","Créer de la richesse par l’innovation, l’agriculture, l’industrie, les services et l’entrepreneuriat."],
    ["05","Mérite","Reconnaître les efforts, valoriser les capacités et ouvrir les parcours selon les talents."],
    ["06","Démocratie","Préserver le débat, la liberté d’expression, l’alternance et la participation des citoyens."],
  ];
  return (
    <main className="vision-experience">
      <section className="vision-opening">
        <div className="container vision-opening-grid">
          <div className="section-index">Notre philosophie</div>
          <h2>Une République de compétence,<br/><em>unie par le travail.</em></h2>
          <p>Notre regard associe souveraineté nationale, efficacité publique, justice sociale et participation citoyenne.</p>
        </div>
      </section>
      <section className="vision-principles">
        <div className="container">{principles.map(([number,title,text]) => (
          <article key={number}><b>{number}</b><h3>{title}</h3><p>{text}</p><ArrowRight/></article>
        ))}</div>
      </section>
      <section className="vision-development">
        <div className="container vision-development-grid">
          <div><span>Notre projet</span><h2>Le développement au service de chaque citoyen.</h2></div>
          <div>
            <p>Une ambition nationale doit relier les grandes politiques publiques aux réalités quotidiennes.</p>
            <Link href={`${prefix}/nos-actions/developpement`} className="text-link">Découvrir nos engagements <ArrowRight size={16}/></Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export function DirectionPage() {
  const organs = [
    ["01","Présidence nationale","Assure la représentation, l’impulsion politique et la conduite générale des orientations."],
    ["02","Bureau politique","Réunit les responsables chargés de la stratégie, de l’orientation et de la coordination politique."],
    ["03","Secrétariat général","Organise la mise en œuvre des décisions et assure le fonctionnement quotidien du parti."],
    ["04","Conseil national","Accompagne les grandes orientations et relie les instances nationales aux structures territoriales."],
  ];
  return (
    <main className="leadership-experience">
      <section className="leader-portrait-section">
        <div className="container leader-portrait-grid">
          <div className="leader-photo">
            <Image src="/images/leadership/vital-kamerhe.png" alt="Vital Kamerhe" fill sizes="(max-width:800px) 100vw, 45vw"/>
            <span>Présidence nationale</span>
          </div>
          <div className="leader-bio">
            <div className="section-index">Présidence nationale / 01</div>
            <h2>Vital Kamerhe</h2>
            <p className="leader-role">Président national de l’UNC</p>
            <p>Vital Kamerhe est une figure de la vie politique congolaise contemporaine. Fondateur de l’UNC, il conduit les orientations nationales du parti depuis sa création en 2010.</p>
            <p>Sa trajectoire publique comprend des responsabilités parlementaires et exécutives, ainsi que la présidence de l’Assemblée nationale en mai 2024.</p>
          </div>
        </div>
      </section>
      <section className="leadership-organs">
        <div className="container">
          <div className="leadership-organs-head"><div><span>Présidence nationale</span><h2>Des organes complémentaires.</h2></div><p>Les organes structurent la vie interne et la représentation publique du parti.</p></div>
          <div className="leadership-organs-grid">{organs.map(([number,title,text]) => (
            <article key={number}><b>{number}</b><h3>{title}</h3><p>{text}</p></article>
          ))}</div>
        </div>
      </section>
    </main>
  );
}
