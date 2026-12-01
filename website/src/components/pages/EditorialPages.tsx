import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getLocalizedNews, newsCategories } from "@/data/news";
import type { Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

export function NewsPage({
  prefix,
  articleIndex,
  categorySlug,
  locale = "fr",
}: {
  prefix: string;
  articleIndex?: number;
  categorySlug?: string;
  locale?: Locale;
}) {
  const news = getLocalizedNews(locale);
  const article = articleIndex === undefined
    ? undefined
    : news.find((item) => item.id === articleIndex);

  if (article) {
    const related = news
      .filter((item) => item.id !== article.id)
      .sort((left, right) =>
        Math.abs(left.id - article.id) - Math.abs(right.id - article.id),
      )
      .slice(0, 2);

    return (
      <main className="news-story-page">
        <div className="container news-story-container">
          <Link href={`${prefix}/actualites`} className="news-back-link">
            <ArrowLeft size={16}/> Toutes les actualités
          </Link>
          <article className="news-story">
            <header className="news-story-heading">
              <div className="news-story-topline">
                <span className="news-category-label">{article.category}</span>
                <span className="news-demo-label">Édition de démonstration</span>
              </div>
              <h1>{article.title}</h1>
              <p className="news-story-dek">{article.summary}</p>
              <div className="news-story-byline">
                <span className="news-byline-mark" aria-hidden="true">UNC</span>
                <span>Rédaction éditoriale<br/><b>Contenu fictif · pour maquette</b></span>
                <time dateTime={article.publishedAt}>{article.date}</time>
                <span>{article.readingTime} de lecture</span>
              </div>
            </header>
            <figure className="news-story-image">
              <Image
                src={article.image}
                alt={article.imageAlt}
                fill
                priority
                sizes="(max-width: 800px) 100vw, 1000px"
              />
              <figcaption>Photographie d’illustration · {article.category}</figcaption>
            </figure>
            <div className="news-story-layout">
              <aside className="news-story-aside">
                <span>Dans cet article</span>
                <ol>
                  {article.sections.map((section, index) => (
                    <li key={section.heading}>
                      <a href={`#section-${index + 1}`}>{section.heading}</a>
                    </li>
                  ))}
                </ol>
                <div className="news-story-tags">
                  <span>Mots-clés</span>
                  {article.tags.map((tag) => <i key={tag}>{tag}</i>)}
                </div>
              </aside>
              <div className="news-story-content">
                <p className="news-story-lead">{article.lead}</p>
                {article.sections.map((section, index) => (
                  <section id={`section-${index + 1}`} key={section.heading}>
                    <span className="news-section-number">0{index + 1}</span>
                    <h2>{section.heading}</h2>
                    {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  </section>
                ))}
                <aside className="news-key-points">
                  <span>À retenir</span>
                  <ul>{article.keyPoints.map((point) => <li key={point}>{point}</li>)}</ul>
                </aside>
                <p className="news-demo-disclaimer">
                  Cet article est un exemple éditorial créé pour la maquette. Il ne rapporte pas un événement réel.
                </p>
              </div>
            </div>
          </article>
          <section className="news-related">
            <div className="news-related-heading">
              <span>Continuer la lecture</span>
              <h2>D’autres perspectives.</h2>
            </div>
            <div className="news-related-list">
              {related.map((item) => (
                <Link href={`${prefix}/actualites/article-${item.id}`} key={item.id}>
                  <span>{item.category}</span>
                  <h3>{item.title}</h3>
                  <ArrowRight size={18}/>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
    );
  }

  const selectedCategory = newsCategories.find((category) => category.slug === categorySlug);
  const visibleNews = selectedCategory
    ? news.filter((item) => item.categorySlug === selectedCategory.slug)
    : news;
  const [featured, ...moreArticles] = visibleNews;

  return (
    <main className="news-index">
      <section className="news-index-hero">
        <div className="container news-index-hero-inner">
          <div className="news-index-kicker"><span/> Actualités · Voix & perspectives</div>
          <p className="news-demo-label">Exemples éditoriaux · données de démonstration</p>
          <h1>Lire le pays.<br/><em>Préparer demain.</em></h1>
          <div className="news-index-bottom">
            <p>Des idées, des territoires et des engagements pour penser l’avenir commun.</p>
            <span>{visibleNews.length.toString().padStart(2, "0")} ARTICLES <i>·</i> {selectedCategory?.label ?? "TOUTES LES RUBRIQUES"}</span>
          </div>
          <div className="news-index-mark" aria-hidden="true">UNC</div>
        </div>
      </section>
      <nav className="container news-category-nav" aria-label="Filtrer par rubrique">
        <Link
          href={`${prefix}/actualites`}
          aria-current={!selectedCategory ? "page" : undefined}
        >
          Toutes
        </Link>
        {newsCategories.map((category) => (
          <Link
            href={`${prefix}/actualites?rubrique=${category.slug}`}
            aria-current={selectedCategory?.slug === category.slug ? "page" : undefined}
            key={category.slug}
          >
            {category.label}
          </Link>
        ))}
      </nav>
      {featured ? (
        <div className="container news-index-content">
          <article className="news-feature">
            <Link className="news-feature-image" href={`${prefix}/actualites/article-${featured.id}`} aria-label={`Lire : ${featured.title}`}>
              <Image src={featured.image} alt={featured.imageAlt} fill priority sizes="(max-width: 800px) 100vw, 60vw"/>
              <span className="news-feature-index">À LA UNE <b>01</b></span>
              <span className="news-image-caption">Photographie d’illustration</span>
            </Link>
            <div className="news-feature-copy">
              <div className="news-item-meta">
                <span>{featured.category}</span><time dateTime={featured.publishedAt}>{featured.date}</time>
              </div>
              <h2><Link href={`${prefix}/actualites/article-${featured.id}`}>{featured.title}</Link></h2>
              <p>{featured.summary}</p>
              <div className="news-feature-foot">
                <span>{featured.readingTime} de lecture</span>
                <Link href={`${prefix}/actualites/article-${featured.id}`} className="text-link">
                  Lire le dossier <ArrowRight size={16}/>
                </Link>
              </div>
            </div>
          </article>
          {moreArticles.length > 0 && (
            <section className="news-latest">
              <div className="news-latest-heading">
                <div><span>Le fil des idées</span><h2>À découvrir.</h2></div>
                <p>Des dossiers conçus comme des exemples de contenu pour la maquette.</p>
              </div>
              <div className="news-latest-list">
                {moreArticles.map((item, index) => (
                  <article key={item.id}>
                    <span className="news-latest-number">{String(index + 2).padStart(2, "0")}</span>
                    <Link href={`${prefix}/actualites/article-${item.id}`} className="news-latest-image">
                      <Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 800px) 35vw, 240px"/>
                    </Link>
                    <div className="news-latest-copy">
                      <div className="news-item-meta"><span>{item.category}</span><time dateTime={item.publishedAt}>{item.date}</time></div>
                      <h3><Link href={`${prefix}/actualites/article-${item.id}`}>{item.title}</Link></h3>
                      <p>{item.summary}</p>
                    </div>
                    <Link href={`${prefix}/actualites/article-${item.id}`} className="news-latest-arrow" aria-label={`Lire : ${item.title}`}>
                      <ArrowRight size={18}/>
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      ) : <p className="container news-empty">Aucune actualité n’est disponible dans cette rubrique.</p>}
    </main>
  );
}

export function MediaPage({ locale = "fr" }: { locale?: Locale }) {
  const t = getMessages(locale);
  const categories = [t("media.photos"),t("media.meetings"),t("media.youth"),t("media.women"),t("media.territories"),t("media.innovation")];
  const media = [
    ["/images/activities/congress.jpg","Rencontres nationales"],
    ["/images/activities/conference.jpg","Échanges institutionnels"],
    ["/images/youth/young-entrepreneurs.jpg","Jeunesse"],
    ["/images/women/women-entrepreneurs.jpg","Femmes"],
    ["/images/development/agriculture.jpg","Territoires"],
    ["/images/development/technology.jpg","Transformation numérique"],
  ];
  return (
    <main className="media-experience">
      <section className="container media-intro">
        <div><span>Regards · Territoires · Engagement</span><h2>Des images pour raconter les idées en mouvement.</h2></div>
        <p>Ces visuels illustrent les thèmes et engagements présentés sur le site. Ils ne constituent pas des archives photographiques officielles de l’UNC.</p>
      </section>
      <nav className="media-filter" aria-label="Thèmes illustrés"><div className="container">{categories.map((category) => <span key={category}>{category}</span>)}</div></nav>
      <section className="container media-mosaic">{media.map(([image,caption],index) => (
        <figure className={index === 0 ? "media-wide" : index === 3 ? "media-tall" : ""} key={caption}>
          <Image src={image} alt={`${caption}, photographie d’illustration`} fill sizes="(max-width:800px) 100vw, 50vw"/>
          <figcaption><span>0{index + 1}</span>{caption}<small>Photographie d’illustration</small></figcaption>
        </figure>
      ))}</section>
    </main>
  );
}

export function CommuniquesPage({ locale = "fr" }: { locale?: Locale }) {
  const t = getMessages(locale);
  const formats = [
    ["01",t("communiques.press"),t("communiques.pressCopy")],
    ["02",t("communiques.institutional"),t("communiques.institutionalCopy")],
    ["03",t("communiques.notes"),t("communiques.notesCopy")],
  ];
  return (
    <main className="container communiques-page">
      <div className="communique-feature">
        <span>Parole institutionnelle</span>
        <h1>Des informations vérifiables, publiées avec responsabilité.</h1>
        <p>Chaque communiqué officiel doit être accompagné de sa date, de son instance émettrice et, lorsque disponible, de sa référence documentaire.</p>
      </div>
      <div className="publication-types">{formats.map(([number,title,description]) => (
        <article key={number}><b>{number}</b><div><span>Type de publication</span><h3>{title}</h3><p>{description}</p></div></article>
      ))}</div>
      <p className="publication-integrity-note">Aucune publication n’est affichée sans date et source institutionnelle vérifiables.</p>
    </main>
  );
}

export function SpeechesPage({ locale = "fr" }: { locale?: Locale }) {
  const t = getMessages(locale);
  const formats = [
    ["01",t("speeches.addresses"),t("speeches.addressesCopy")],
    ["02",t("speeches.declarations"),t("speeches.declarationsCopy")],
    ["03",t("speeches.public"),t("speeches.publicCopy")],
  ];
  return (
    <main className="container speeches-page">
      <div className="speeches-feature">
        <span>La parole publique</span>
        <h1>Des idées portées avec clarté, au service de l’avenir commun.</h1>
        <p>Les prises de parole sont classées par intervenant, date et contexte institutionnel afin de préserver leur sens et leur traçabilité.</p>
      </div>
      <div className="publication-types speeches-types">{formats.map(([number,title,description]) => (
        <article key={number}><b>{number}</b><div><span>Format de prise de parole</span><h3>{title}</h3><p>{description}</p></div></article>
      ))}</div>
      <p className="publication-integrity-note">Les discours publiés doivent renvoyer à une source ou à un enregistrement vérifiable.</p>
    </main>
  );
}
