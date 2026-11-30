import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { historyEvents } from "@/data/history";
import { news } from "@/data/news";

export function HomePage({ prefix }: { prefix: string }) {
  return (
    <main>
      <Hero prefix={prefix} />
      <HomeManifesto prefix={prefix} />
      <HomeLeadership prefix={prefix} />
      <HomeHistory prefix={prefix} />
      <HomeActions prefix={prefix} />
      <HomeNews prefix={prefix} />
      <HomeInvitation prefix={prefix} />
    </main>
  );
}

function Hero({ prefix }: { prefix: string }) {
  return (
    <section className="hero">
      <Image src="/images/hero/home-hero.jpg" alt="Vue du fleuve Congo depuis Kinshasa" fill priority sizes="100vw" className="hero-image" />
      <div className="hero-shade" />
      <div className="hero-stripe" />
      <div className="container hero-content">
        <div className="hero-kicker"><span /> Union pour la Nation Congolaise</div>
        <h1>L&apos;union pour la paix<br />et le progrès de la patrie.</h1>
        <p>Une vision nationale fondée sur la compétence, la solidarité, le travail productif et le bien-être des citoyens congolais.</p>
        <div className="hero-actions">
          <Link href={`${prefix}/le-parti/vision`} className="button button-primary">Découvrir notre vision <ArrowRight size={18} /></Link>
          <Link href={`${prefix}/le-parti/histoire`} className="button button-white">Notre histoire</Link>
        </div>
      </div>
      <div className="hero-number">01 <span>/ 06</span></div>
    </section>
  );
}

function HomeManifesto({ prefix }: { prefix: string }) {
  const principles = ["Compétence", "Solidarité", "Travail"];

  return (
    <section className="home-manifesto">
      <div className="container">
        <div className="home-section-label"><span>01</span> Notre cap</div>
        <div className="home-manifesto-layout">
          <h2>Construire une nation souveraine <em>par le travail et l&apos;union.</em></h2>
          <div className="home-manifesto-aside">
            <p>L&apos;UNC porte une ambition de progrès, de justice sociale et de responsabilité collective au service de chaque citoyen congolais.</p>
            <Link href={`${prefix}/le-parti`} className="home-text-link">Découvrir le parti <ArrowRight size={17} /></Link>
          </div>
        </div>
        <div className="home-principles" aria-label="Principes de l’UNC">
          {principles.map((principle, index) => (
            <div key={principle}><span>0{index + 1}</span><strong>{principle}</strong></div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomeLeadership({ prefix }: { prefix: string }) {
  return (
    <section className="home-leadership">
      <div className="container home-leadership-layout">
        <figure className="home-leader-portrait">
          <div className="home-portrait-accent" />
          <Image
            src="/images/leadership/vital-kamerhe.png"
            alt="Vital Kamerhe, président national de l’UNC"
            fill
            sizes="(max-width: 760px) 100vw, 38vw"
          />
          <figcaption>Présidence nationale</figcaption>
        </figure>
        <div className="home-leadership-copy">
          <div className="home-section-label home-section-label-light"><span>02</span> Une ambition nationale</div>
          <p className="home-eyebrow">Vital Kamerhe · Président national de l&apos;UNC</p>
          <h2>Rendre possible le progrès <em>de chaque Congolais.</em></h2>
          <p className="home-leadership-description">Réunir les compétences, protéger l&apos;unité nationale et transformer les idées en actions concrètes : une ambition qui s&apos;appuie sur les provinces, les structures et l&apos;engagement des citoyens.</p>
          <Link href={`${prefix}/le-parti/direction`} className="home-text-link home-text-link-light">Rencontrer la direction <ArrowRight size={17} /></Link>
        </div>
      </div>
    </section>
  );
}

function HomeHistory({ prefix }: { prefix: string }) {
  const milestones = historyEvents.filter((event) => ["2010", "2018", "2024"].includes(event.year));

  return (
    <section className="home-history">
      <div className="container">
        <div className="home-history-heading">
          <div>
            <div className="home-section-label"><span>03</span> Repères</div>
            <h2>Une trajectoire inscrite dans la République.</h2>
          </div>
          <Link href={`${prefix}/le-parti/histoire`} className="home-text-link">Parcourir notre histoire <ArrowRight size={17} /></Link>
        </div>
        <div className="home-milestones">
          {milestones.map((event) => (
            <article key={event.year}>
              <span className="home-milestone-marker" aria-hidden="true" />
              <p>{event.category}</p>
              <time>{event.year}</time>
              <h3>{event.title}</h3>
              <span className="home-milestone-source">Source : {event.source}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomeActions({ prefix }: { prefix: string }) {
  const actions = [
    {
      slug: "jeunesse",
      title: "Jeunesse",
      summary: "Faire une place aux idées, aux compétences et à l'initiative de la nouvelle génération.",
    },
    {
      slug: "femmes",
      title: "Femmes",
      summary: "Reconnaître le rôle des femmes dans la vie publique, l'économie et la cohésion sociale.",
    },
    {
      slug: "developpement",
      title: "Développement",
      summary: "Soutenir une économie productive, portée par les territoires et les savoir-faire locaux.",
    },
  ];

  return (
    <section className="home-actions">
      <div className="container home-actions-layout">
        <div className="home-actions-intro">
          <div className="home-section-label"><span>04</span> Nos actions</div>
          <h2>Des priorités qui prennent racine dans le quotidien.</h2>
          <p>Découvrez les engagements de l&apos;UNC pour une société plus solidaire et un développement ancré dans les réalités du pays.</p>
          <Link href={`${prefix}/nos-actions/developpement`} className="home-text-link">Explorer le développement <ArrowRight size={17} /></Link>
        </div>
        <div className="home-action-list">
          {actions.map((action, index) => (
            <Link href={`${prefix}/nos-actions/${action.slug}`} className="home-action-row" key={action.slug}>
              <span className="home-action-number">0{index + 1}</span>
              <span className="home-action-content">
                <strong>{action.title}</strong>
                <span>{action.summary}</span>
              </span>
              <ArrowUpRight className="home-action-arrow" size={22} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomeNews({ prefix }: { prefix: string }) {
  return (
    <section className="home-news">
      <div className="container home-news-layout">
        <div className="home-news-intro">
          <div className="home-section-label"><span>05</span> Actualités</div>
          <h2>Les idées et les débats qui façonnent le pays.</h2>
          <Link href={`${prefix}/actualites`} className="home-text-link">Toutes les actualités <ArrowRight size={17} /></Link>
        </div>
        <div className="home-news-list">
          {news.map((item, index) => (
            <article className="home-news-item" key={item.title}>
              <Link href={`${prefix}/actualites/article-${index + 1}`}>
                <div className="home-news-meta"><span>{item.category}</span><time>{item.date}</time></div>
                <h3>{item.title}</h3>
                <ArrowUpRight className="home-news-arrow" size={19} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomeInvitation({ prefix }: { prefix: string }) {
  return (
    <section className="home-invitation">
      <div className="container home-invitation-layout">
        <div>
          <div className="home-section-label home-section-label-light"><span>06</span> S&apos;engager</div>
          <h2>La nation se construit <em>avec vous.</em></h2>
        </div>
        <div className="home-invitation-aside">
          <p>Partagez vos idées, vos compétences et votre énergie au service d&apos;un avenir commun.</p>
          <div className="home-invitation-links">
            <Link href={`${prefix}/rejoindre`} className="button button-white">Rejoindre l&apos;UNC <ArrowRight size={18} /></Link>
            <Link href={`${prefix}/agenda`} className="home-invitation-secondary">Consulter l&apos;agenda <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
