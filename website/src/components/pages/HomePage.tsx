import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getLocalizedHistory } from "@/data/history";
import { getLocalizedNews } from "@/data/news";
import { getMessages } from "@/i18n/messages";
import type { Locale } from "@/i18n/config";

export function HomePage({ prefix, locale = "fr" }: { prefix: string; locale?: Locale }) {
  return (
    <main>
      <Hero prefix={prefix} locale={locale} />
      <HomeManifesto prefix={prefix} locale={locale} />
      <HomeLeadership prefix={prefix} locale={locale} />
      <HomeHistory prefix={prefix} locale={locale} />
      <HomeActions prefix={prefix} locale={locale} />
      <HomeNews prefix={prefix} locale={locale} />
      <HomeInvitation prefix={prefix} locale={locale} />
    </main>
  );
}

function Hero({ prefix, locale }: { prefix: string; locale: Locale }) {
  const t = getMessages(locale);
  return (
    <section className="hero">
      <Image src="/images/hero/home-hero.jpg" alt="Vue du fleuve Congo depuis Kinshasa" fill priority sizes="100vw" className="hero-image" />
      <div className="hero-shade" />
      <div className="hero-stripe" />
      <div className="container hero-content">
        <div className="hero-kicker"><span /> {t("home.kicker")}</div>
        <h1>{t("home.heroTitle")}</h1>
        <p>{t("home.heroCopy")}</p>
        <div className="hero-actions">
          <Link href={`${prefix}/le-parti/vision`} className="button button-primary">{t("home.discoverVision")} <ArrowRight size={18} /></Link>
          <Link href={`${prefix}/le-parti/histoire`} className="button button-white">{t("home.ourHistory")}</Link>
        </div>
      </div>
      <div className="hero-number">01 <span>/ 06</span></div>
    </section>
  );
}

function HomeManifesto({ prefix, locale }: { prefix: string; locale: Locale }) {
  const t = getMessages(locale);
  const principles = [t("home.competence"), t("home.solidarity"), t("home.work")];

  return (
    <section className="home-manifesto">
      <div className="container">
        <div className="home-section-label"><span>01</span> {t("home.direction")}</div>
        <div className="home-manifesto-layout">
          <h2>{t("home.manifestoTitle")}</h2>
          <div className="home-manifesto-aside">
            <p>{t("home.manifestoCopy")}</p>
            <Link href={`${prefix}/le-parti`} className="home-text-link">{t("home.discoverParty")} <ArrowRight size={17} /></Link>
          </div>
        </div>
        <div className="home-principles" aria-label={t("home.principlesLabel")}>
          {principles.map((principle, index) => (
            <div key={principle}><span>0{index + 1}</span><strong>{principle}</strong></div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomeLeadership({ prefix, locale }: { prefix: string; locale: Locale }) {
  const t = getMessages(locale);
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
          <figcaption>{t("footer.presidence")}</figcaption>
        </figure>
        <div className="home-leadership-copy">
          <div className="home-section-label home-section-label-light"><span>02</span> {t("home.nationalAmbition")}</div>
          <p className="home-eyebrow">Vital Kamerhe · Président national de l&apos;UNC</p>
          <h2>Rendre possible le progrès <em>de chaque Congolais.</em></h2>
          <p className="home-leadership-description">{t("home.leadershipCopy")}</p>
          <Link href={`${prefix}/le-parti/direction`} className="home-text-link home-text-link-light">{t("home.meetLeadership")} <ArrowRight size={17} /></Link>
        </div>
      </div>
    </section>
  );
}

function HomeHistory({ prefix, locale }: { prefix: string; locale: Locale }) {
  const t = getMessages(locale);
  const historyEvents = getLocalizedHistory(locale);
  const milestones = historyEvents.filter((event) => ["2010", "2018", "2024"].includes(event.year));

  return (
    <section className="home-history">
      <div className="container">
        <div className="home-history-heading">
          <div>
            <div className="home-section-label"><span>03</span> {t("home.landmarks")}</div>
            <h2>{t("home.historyTitle")}</h2>
          </div>
          <Link href={`${prefix}/le-parti/histoire`} className="home-text-link">{t("home.historyLink")} <ArrowRight size={17} /></Link>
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

function HomeActions({ prefix, locale }: { prefix: string; locale: Locale }) {
  const t = getMessages(locale);
  const actions = [
    {
      slug: "jeunesse",
      title: t("home.youth"),
      summary: t("home.youthCopy"),
    },
    {
      slug: "femmes",
      title: t("home.women"),
      summary: t("home.womenCopy"),
    },
    {
      slug: "developpement",
      title: t("home.development"),
      summary: t("home.developmentCopy"),
    },
  ];

  return (
    <section className="home-actions">
      <div className="container home-actions-layout">
        <div className="home-actions-intro">
          <div className="home-section-label"><span>04</span> {t("home.actions")}</div>
          <h2>{t("home.actionsTitle")}</h2>
          <p>{t("home.actionsCopy")}</p>
          <Link href={`${prefix}/nos-actions/developpement`} className="home-text-link">{t("home.exploreDevelopment")} <ArrowRight size={17} /></Link>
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

function HomeNews({ prefix, locale }: { prefix: string; locale: Locale }) {
  const t = getMessages(locale);
  const news = getLocalizedNews(locale);
  return (
    <section className="home-news">
      <div className="container home-news-layout">
        <div className="home-news-intro">
          <div className="home-section-label"><span>05</span> {t("home.news")}</div>
          <h2>{t("home.newsTitle")}</h2>
          <Link href={`${prefix}/actualites`} className="home-text-link">{t("home.allNews")} <ArrowRight size={17} /></Link>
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

function HomeInvitation({ prefix, locale }: { prefix: string; locale: Locale }) {
  const t = getMessages(locale);
  return (
    <section className="home-invitation">
      <div className="container home-invitation-layout">
        <div>
          <div className="home-section-label home-section-label-light"><span>06</span> {t("home.commit")}</div>
          <h2>{t("home.commitTitle")}</h2>
        </div>
        <div className="home-invitation-aside">
          <p>{t("home.commitCopy")}</p>
          <div className="home-invitation-links">
            <Link href={`${prefix}/rejoindre`} className="button button-white">{t("common.join")} <ArrowRight size={18} /></Link>
            <Link href={`${prefix}/agenda`} className="home-invitation-secondary">{t("home.consultAgenda")} <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
