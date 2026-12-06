import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getLocalizedHistory } from "@/data/history";
import { getMessages } from "@/i18n/messages";
import type { Locale } from "@/i18n/config";

export function PartyOverviewPage({ prefix, locale = "fr" }: { prefix: string; locale?: Locale }) {
  const t = getMessages(locale);
  const historyEvents = getLocalizedHistory(locale);
  const milestones = historyEvents.filter((event) =>
    ["2010", "2018", "2024"].includes(event.year),
  );
  const sections = [
    ["01", t("party.history"), t("party.historyCopy"), "histoire"],
    ["02", t("party.vision"), t("party.visionCopy"), "vision"],
    ["03", t("party.presidence"), t("party.presidenceCopy"), "direction"],
    ["04", t("party.organization"), t("party.organizationCopy"), "organisation"],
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

export function HistoryPage({ prefix, locale = "fr" }: { prefix: string; locale?: Locale }) {
  const t = getMessages(locale);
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
      <HistoryTimeline locale={locale}/>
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

function HistoryTimeline({ locale = "fr" }: { locale?: Locale }) {
  const historyEvents = getLocalizedHistory(locale);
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

export function VisionPage({ prefix, locale = "fr" }: { prefix: string; locale?: Locale }) {
  const t = getMessages(locale);
  const principles = [
    ["01",t("party.unity"),t("party.unityCopy")],
    ["02",t("party.competentGovernance"),t("party.competentGovernanceCopy")],
    ["03",t("party.socialJustice"),t("party.socialJusticeCopy")],
    ["04",t("party.productiveWork"),t("party.productiveWorkCopy")],
    ["05",t("party.merit"),t("party.meritCopy")],
    ["06",t("party.democracy"),t("party.democracyCopy")],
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

type LeaderDetail = { label: string; value: string };
type LeaderValue = { title: string; description: string };
type LeaderSource = { label: string; href: string };
type LeaderProfileProps = {
  name: string;
  role: string;
  sectionLabel: string;
  summary: string;
  image?: string;
  initials: string;
  details: LeaderDetail[];
  visionTitle: string;
  visionCopy: string;
  values: LeaderValue[];
  socials: LeaderSource[];
  sources: LeaderSource[];
  portraitNote?: string;
};

function LeaderProfile({
  name,
  role,
  sectionLabel,
  summary,
  image,
  initials,
  details,
  visionTitle,
  visionCopy,
  values,
  socials,
  sources,
  portraitNote,
}: LeaderProfileProps) {
  return (
    <main className="leader-profile-page">
      <section className="leader-profile-hero">
        <div className="container leader-profile-hero-inner">
          <div className={`leader-profile-portrait${image ? "" : " has-monogram"}`}>
            {image ? (
              <Image src={image} alt={`Portrait de ${name}`} fill sizes="(max-width:800px) 100vw, 42vw"/>
            ) : (
              <span className="leader-profile-monogram" aria-hidden="true">{initials}</span>
            )}
            <span className="leader-profile-portrait-label">{portraitNote ?? role}</span>
          </div>
          <div className="leader-profile-heading">
            <span>{sectionLabel}</span>
            <h1>{name}</h1>
            <p className="leader-profile-role">{role}</p>
            <p className="leader-profile-summary">{summary}</p>
            <a className="leader-profile-more" href="#parcours">Découvrir le parcours <ArrowRight size={17}/></a>
          </div>
        </div>
        <span className="leader-profile-watermark" aria-hidden="true">UNC</span>
      </section>

      <section className="container leader-profile-details" id="parcours">
        <div className="leader-profile-story">
          <span className="leader-profile-kicker">Parcours public</span>
          <h2>Un engagement<br/><em>au service du pays.</em></h2>
          <p>{summary}</p>
          <div className="leader-profile-timeline">
            {details.map((detail, index) => (
              <article key={detail.label}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{detail.label}</h3><p>{detail.value}</p></div>
              </article>
            ))}
          </div>
        </div>
        <aside className="leader-profile-vision">
          <span>Vision et responsabilités</span>
          <h2>{visionTitle}</h2>
          <p>{visionCopy}</p>
          <div className="leader-profile-values">
            {values.map((value, index) => (
              <article key={value.title}><b>{String(index + 1).padStart(2, "0")}</b><div><h3>{value.title}</h3><p>{value.description}</p></div></article>
            ))}
          </div>
        </aside>
      </section>

      <section className="leader-profile-links">
        <div className="container leader-profile-links-inner">
          <div>
            <span>Liens publics et références</span>
            <h2>Pour aller plus loin.</h2>
            <p>Les biographies synthétisent des sources publiques et restent à valider par les intéressés. Les comptes personnels et coordonnées sont affichés uniquement lorsqu’ils peuvent être reliés à une source vérifiable.</p>
          </div>
          <div className="leader-profile-link-groups">
            <div><h3>Réseaux et profils</h3>
              {socials.length ? socials.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label}<ArrowUpRight size={16}/></a>
              )) : <p className="leader-profile-unconfirmed">Aucun compte social personnel vérifié pour publication.</p>}
            </div>
            <div><h3>Sources biographiques</h3>
              {sources.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label}<ArrowUpRight size={16}/></a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export function DirectionPage() {
  return (
    <LeaderProfile
      name="Vital Kamerhe"
      role="Président national de l’UNC"
      sectionLabel="Direction nationale · UNC"
      summary="Économiste et homme politique congolais, Vital Kamerhe a lancé l’Union pour la Nation Congolaise en 2010. Son parcours public comprend des responsabilités gouvernementales et parlementaires."
      image="/images/leadership/vital-kamerhe.png"
      initials="VK"
      details={[
        { label: "Formation", value: "Licence en sciences économiques, Université de Kinshasa (1987)." },
        { label: "Engagement politique", value: "Fondateur de l’UNC, lancée en décembre 2010." },
        { label: "Responsabilités publiques", value: "Président de l’Assemblée nationale de 2006 à 2009, puis de 2024 à 2025." },
      ]}
      visionTitle="Unité, compétence et progrès partagé."
      visionCopy="Cette présentation reprend les principes généraux portés par l’UNC ; elle ne constitue pas une citation personnelle attribuée à Vital Kamerhe."
      values={[
        { title: "Unité nationale", description: "Faire de la diversité du pays une force collective." },
        { title: "Compétence", description: "Placer le mérite et la responsabilité au cœur de l’action." },
        { title: "Travail productif", description: "Encourager la création de valeur et le développement des territoires." },
        { title: "Justice sociale", description: "Faire du progrès une ambition partagée." },
      ]}
      socials={[{ label: "X · Vital Kamerhe", href: "https://x.com/VitalKamerhe1" }]}
      sources={[
        { label: "Biographie et parcours (Wikipédia)", href: "https://fr.wikipedia.org/wiki/Vital_Kamerhe" },
        { label: "Notice biographique (Wikidata)", href: "https://www.wikidata.org/wiki/Q981106" },
      ]}
    />
  );
}

export function SecretaryGeneralPage() {
  return (
    <LeaderProfile
      name="Billy Kambale"
      role="Secrétaire général de l’UNC"
      sectionLabel="Secrétariat général · UNC"
      summary="Politologue congolais, Billy Kambale a exercé des responsabilités dans le secteur public et au sein de l’UNC. Il a été nommé Secrétaire général du parti en 2021."
      image="/images/leadership/billy%20kambale.jpeg"
      initials="BK"
      portraitNote="Secrétariat général · UNC"
      details={[
        { label: "Formation", value: "Licence en politiques internationales, Université de Kinshasa." },
        { label: "Parcours public", value: "Ancien ministre de la Jeunesse et de la Nouvelle citoyenneté (2019–2021) et conseiller politique à la Présidence de la République." },
        { label: "Responsabilité à l’UNC", value: "Nommé Secrétaire général en juin 2021." },
      ]}
      visionTitle="Jeunesse, citoyenneté et engagement collectif."
      visionCopy="Ces thèmes sont documentés dans son parcours ministériel. Aucune déclaration de vision personnelle ou de programme du Secrétariat général n’est attribuée ici sans publication officielle vérifiable."
      values={[
        { title: "Jeunesse", description: "Un domaine central de son expérience gouvernementale." },
        { title: "Nouvelle citoyenneté", description: "Un portefeuille ministériel consacré à la participation citoyenne." },
        { title: "Coordination politique", description: "Une responsabilité exercée auprès de la Présidence de la République." },
      ]}
      socials={[]}
      sources={[
        { label: "Notice biographique · Banque africaine de développement", href: "https://aec.afdb.org/fr/speakers/billy-eraston-kambale-tsongo" },
        { label: "Biographie et références (Wikipédia)", href: "https://fr.wikipedia.org/wiki/Billy_Kambale" },
      ]}
    />
  );
}
