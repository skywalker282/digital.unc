import Image from "next/image";
import Link from "next/link";
import { getLocalizedNews, getLocalizedNewsCategories } from "@/data/news";
import type { Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

type EditorialCopy = {
  news: {
    kicker: string; demo: string; title1: string; title2: string; intro: string;
    all: string; articles: string; allCategories: string; featured: string;
    caption: string; reading: string; latestTitle: string; latestIntro: string;
    empty: string; filterLabel: string;
  };
  media: {
    kicker: string; title: string; intro: string; filterLabel: string; caption: string;
    captions: [string, string, string, string, string, string];
  };
  communiques: {
    kicker: string; title: string; intro: string; publicationType: string; integrity: string;
  };
  speeches: {
    kicker: string; title: string; intro: string; format: string; integrity: string;
  };
};

const editorialCopy: Record<Locale, EditorialCopy> = {
  fr: {
    news: { kicker: "Actualités · Voix & perspectives", demo: "Exemples éditoriaux · données de démonstration", title1: "Lire le pays.", title2: "Préparer demain.", intro: "Des idées, des territoires et des engagements pour penser l’avenir commun.", all: "Toutes", articles: "ARTICLES", allCategories: "TOUTES LES RUBRIQUES", featured: "À LA UNE", caption: "Photographie d’illustration", reading: "de lecture", latestTitle: "À découvrir.", latestIntro: "Des dossiers conçus comme des exemples de contenu pour la maquette.", empty: "Aucune actualité n’est disponible dans cette rubrique.", filterLabel: "Filtrer par rubrique" },
    media: { kicker: "Regards · Territoires · Engagement", title: "Des images pour raconter les idées en mouvement.", intro: "Ces visuels illustrent les thèmes et engagements présentés sur le site. Ils ne constituent pas des archives photographiques officielles de l’UNC.", filterLabel: "Thèmes illustrés", caption: "Photographie d’illustration", captions: ["Rencontres nationales", "Échanges institutionnels", "Jeunesse", "Femmes", "Territoires", "Transformation numérique"] },
    communiques: { kicker: "Parole institutionnelle", title: "Des informations vérifiables, publiées avec responsabilité.", intro: "Chaque communiqué officiel doit être accompagné de sa date, de son instance émettrice et, lorsque disponible, de sa référence documentaire.", publicationType: "Type de publication", integrity: "Aucune publication n’est affichée sans date et source institutionnelle vérifiables." },
    speeches: { kicker: "La parole publique", title: "Des idées portées avec clarté, au service de l’avenir commun.", intro: "Les prises de parole sont classées par intervenant, date et contexte institutionnel afin de préserver leur sens et leur traçabilité.", format: "Format de prise de parole", integrity: "Les discours publiés doivent renvoyer à une source ou à un enregistrement vérifiable." },
  },
  en: {
    news: { kicker: "News · Voices & perspectives", demo: "Editorial examples · demonstration data", title1: "Read the country.", title2: "Prepare tomorrow.", intro: "Ideas, territories and commitments for shaping a shared future.", all: "All", articles: "ARTICLES", allCategories: "ALL CATEGORIES", featured: "TOP STORY", caption: "Illustrative photograph", reading: "read", latestTitle: "Discover.", latestIntro: "Features designed as sample content for this mock-up.", empty: "No news is available in this category.", filterLabel: "Filter by category" },
    media: { kicker: "Perspectives · Territories · Commitment", title: "Images that tell the story of ideas in motion.", intro: "These visuals illustrate the themes and commitments presented on the website. They are not official UNC photographic archives.", filterLabel: "Illustrated themes", caption: "Illustrative photograph", captions: ["National meetings", "Institutional dialogue", "Youth", "Women", "Territories", "Digital transformation"] },
    communiques: { kicker: "Institutional address", title: "Verifiable information, published responsibly.", intro: "Every official statement must include its date, issuing institution and, where available, its document reference.", publicationType: "Publication type", integrity: "No publication is displayed without a verifiable date and institutional source." },
    speeches: { kicker: "Public address", title: "Ideas expressed clearly in service of our shared future.", intro: "Speeches are grouped by speaker, date and institutional context to preserve their meaning and traceability.", format: "Speech format", integrity: "Published speeches must link to a verifiable source or recording." },
  },
  ln: {
    news: { kicker: "Sango · Mingongo mpe makanisi", demo: "Bandakisa ya bokomi · ba-données ya komeka", title1: "Kotanga ekolo.", title2: "Kosala lobi.", intro: "Makanisi, bituka mpe bisala mpo na kokanela lobi ya biso nyonso.", all: "Nyonso", articles: "MASANGO", allCategories: "BATITILE NYONSO", featured: "LIKAMBO YA LIBOSO", caption: "Foto ya ndakisa", reading: "ya kotanga", latestTitle: "Kotala.", latestIntro: "Ba-dossier oyo basalaka lokola bandakisa ya makomi mpo na etaleli oyo.", empty: "Sango ezali te na titile oyo.", filterLabel: "Kopona na titile" },
    media: { kicker: "Botali · Bituka · Bosanganisi", title: "Bafoto mpo na koyebisa makanisi oyo ezali kotambola.", intro: "Bifwanisi oyo ezali kolakisa ba-moto mpe bisala oyo ezwami na esika oyo. Ezali te ba-archives ya UNC ya sembo.", filterLabel: "Ba-moto oyo bafwanisi ezali kolakisa", caption: "Foto ya ndakisa", captions: ["Masangani ya ekolo", "Masolo ya bandako ya Leta", "Bilenge", "Basi", "Bituka", "Mobongoli ya technologie"] },
    communiques: { kicker: "Liloba ya Leta", title: "Basango ya solo, oyo ekoki kotalela, ebimisi na responsablité.", intro: "Lisolo nyonso ya Leta esengaka mokolo, esika ebimaki mpe, soki ezali, référence ya mokanda.", publicationType: "Lolenge ya sango", integrity: "Sango moko te ebimisi soki mokolo mpe source ya Leta ezali te ya kotala." },
    speeches: { kicker: "Liloba ya bato", title: "Makanisi oyo ebandami polele mpo na lobi ya biso nyonso.", intro: "Maloba eandami na mokambi, mokolo mpe contexte ya Leta mpo na kobatela tina mpe bosolo na yango.", format: "Lolenge ya liloba", integrity: "Maloba ebimisi esengaka source to enregistrement ya kotala." },
  },
  sw: {
    news: { kicker: "Habari · Sauti na mitazamo", demo: "Mifano ya uhariri · data ya maonesho", title1: "Someni nchi.", title2: "Tuandae kesho.", intro: "Mawazo, maeneo na ahadi za kuunda mustakabali wa pamoja.", all: "Zote", articles: "MAKALA", allCategories: "VIKUNDI VYOTE", featured: "TAFASIRI KUU", caption: "Picha ya kielelezo", reading: "ya kusoma", latestTitle: "Gundua.", latestIntro: "Maelezo yaliyoundwa kama mfano wa maudhui kwa onyesho hili.", empty: "Hakuna habari inayopatikana katika kikundi hiki.", filterLabel: "Chuja kwa kikundi" },
    media: { kicker: "Mitazamo · Maeneo · Ushirikiano", title: "Picha za kusimulia mawazo yanayobadilika.", intro: "Picha hizi zinaonyesha mada na ahadi zilizowasilishwa kwenye tovuti. Sio jalada rasmi la upigaji picha la UNC.", filterLabel: "Mada za picha", caption: "Picha ya kielelezo", captions: ["Mikutano ya kitaifa", "Mazungumzo ya taasisi", "Vijana", "Wanawake", "Maeneo", "Mabadiliko ya kidijitali"] },
    communiques: { kicker: "Hotuba ya kitaasisi", title: "Taarifa zinazoweza kuthibitishwa, zinazochapishwa kwa uwajibikaji.", intro: "Taarifa rasmi kila moja lazima iwe na tarehe, taasisi iliyotoa na rejea ya hati inapopatikana.", publicationType: "Aina ya taarifa", integrity: "Hakuna taarifa inayochapishwa bila tarehe na chanzo cha taasisi kinachoweza kuthibitishwa." },
    speeches: { kicker: "Hotuba ya umma", title: "Mawazo yanayoelezwa kwa uwazi kwa ajili ya mustakabali wetu wa pamoja.", intro: "Hotuba zimepangwa kwa mzungumzaji, tarehe na mazingira ya taasisi ili kuhifadhi maana na historia yake.", format: "Aina ya hotuba", integrity: "Hotuba zilizochapishwa lazima ziunganishe chanzo au rekodi inayoweza kuthibitishwa." },
  },
  kg: {
    news: { kicker: "Nsangu · Mingongo mpi makanisi", demo: "Bandakisa ya kusonama · bisono ya kutala", title1: "Kutanga nsi.", title2: "Kulonga bilumbu ke kwisa.", intro: "Bantina, bitini mpi bisalu sambu na kuyindula luyindu ya kimosi.", all: "Yonso", articles: "BANSANGU", allCategories: "BAKILASU YONSO", featured: "NA ZULU", caption: "Foto ya kiyindula", reading: "ya kutanga", latestTitle: "Kutala.", latestIntro: "Bimaka kutongama bonso bandakisa ya makanda sambu na model ya kisalu.", empty: "Nsangu kele ve na kilasu yayi.", filterLabel: "Kuposa na kilasu" },
    media: { kicker: "Mumona · Bitini · Kisalu", title: "Bifoto sambu na kusonga bantina ke tembaka.", intro: "Bifwanisa yayi ke monisa bantina mpi bisalu ke songama na site. Ke ba-archives ya foto ya UNC ve.", filterLabel: "Bantina ya bifwanisa", caption: "Foto ya kiyindula", captions: ["Bamvuka ya nsi", "Masolo ya bikonzoni", "Bana-bana", "Bankento", "Bitini", "Kubonga ya teknoloji"] },
    communiques: { kicker: "Liloba ya Leta", title: "Bansangu ya kukiyindulaka, kusonama na kisalu ya sembo.", intro: "Nsangu yonso ya Leta fwete baka kilumbu, institution ya kuyitula mpi, kana kele, lintinu ya mukanda.", publicationType: "Mutindu ya nsangu", integrity: "Nsangu kele ve kana kilumbu mpi source ya Leta ya kukiyindulaka kele ve." },
    speeches: { kicker: "Liloba ya bantu", title: "Bantina ya kisongama polele sambu na luyindu ya kimosi.", intro: "Bandambu ya malwa ke kubaka na muntu ya kuyuvula, kilumbu mpi contexte ya Leta sambu na kubumba ntangu mpi kimvuka.", format: "Mutindu ya liloba", integrity: "Bandambu ya kusonama fwete kutula na source to recording ya kukiyindulaka." },
  },
  lu: {
    news: { kicker: "Tshisamba · Miaku ne biengele", demo: "Tshilejelu tshia kufunda · malu a kuteta", title1: "Kubala ditunga.", title2: "Kulongolola mêba.", intro: "Nanganji, bipango ne bisumbu bua kuelangana meji a matuku atshia.", all: "Yonso", articles: "BISAMBA", allCategories: "BIDIMU BIONSO", featured: "MUKANDA WA KU NTUADILU", caption: "Tshifwanyikiji tshia kumona", reading: "wa kubala", latestTitle: "Kumona.", latestIntro: "Malu alonda bu tshilejelu tshia bidimu tshia tshimfuanyi etshi.", empty: "Tshisamba kadiena mu bidimu ebi.", filterLabel: "Kupeta bilondeshisha bidimu" },
    media: { kicker: "Malu a kumona · Bipango · Ditedibua", title: "Tshifwanyikiji tshia kuambuluisha nanganji idi inyemeka.", intro: "Bifwanyikiji ebi bidi bileja malu ne bisumbu bidi mu site. Kabiena bitaliki bya tshisumbu tshia UNC tshia bushuwa.", filterLabel: "Malu a bifwanyikiji", caption: "Tshifwanyikiji tshia kumona", captions: ["Masangisha a ditunga", "Diyukila dia bimfumu", "Bana-bana", "Bakaji", "Bipango", "Lukudimuishi lua technologie"] },
    communiques: { kicker: "Muaku wa bimfumu", title: "Malu adi mua kukonkolola, afila ne diakalenga.", intro: "Mufoko yonso wa ditunga udi ne dituku, nzubu wa kuafila ne, padiku, numelo wa mukanda.", publicationType: "Mutshi wa mufoko", integrity: "Kakuena mufoko ufila kakuyi dituku ne tshimue tshia bamfumu tshiudi mua kukonkolola." },
    speeches: { kicker: "Muaku wa bantu", title: "Nanganji mifila bimpe bua matuku etu a buonso.", intro: "Malumbu adi alumbuluisha kudi muambi, dituku ne malu a bimfumu bua kulama tshinyi ne tshipeta.", format: "Mutshi wa muaku", integrity: "Malumbu afila adi ne tshimue tshia kuenzejibwa ne tshia kukonkolola." },
  },
};

export function NewsPage({
  prefix,
  categorySlug,
  locale = "fr",
}: {
  prefix: string;
  categorySlug?: string;
  locale?: Locale;
}) {
  const news = getLocalizedNews(locale);
  const copy = editorialCopy[locale].news;
  const newsCategories = getLocalizedNewsCategories(locale);
  const selectedCategory = newsCategories.find((category) => category.slug === categorySlug);
  const visibleNews = selectedCategory
    ? news.filter((item) => item.categorySlug === selectedCategory.slug)
    : news;
  const [featured, ...moreArticles] = visibleNews;

  return (
    <main className="news-index">
      <section className="news-index-hero">
        <div className="container news-index-hero-inner">
          <div className="news-index-kicker"><span/> {copy.kicker}</div>
          <p className="news-demo-label">{copy.demo}</p>
          <h1>{copy.title1}<br/><em>{copy.title2}</em></h1>
          <div className="news-index-bottom">
            <p>{copy.intro}</p>
            <span>{visibleNews.length.toString().padStart(2, "0")} {copy.articles} <i>·</i> {selectedCategory?.label ?? copy.allCategories}</span>
          </div>
          <div className="news-index-mark" aria-hidden="true">UNC</div>
        </div>
      </section>
      <nav className="container news-category-nav" aria-label={copy.filterLabel}>
        <Link
          href={`${prefix}/actualites`}
          aria-current={!selectedCategory ? "page" : undefined}
        >
          {copy.all}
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
            <div className="news-feature-image">
              <Image src={featured.image} alt={featured.imageAlt} fill priority sizes="(max-width: 800px) 100vw, 60vw"/>
              <span className="news-feature-index">{copy.featured} <b>01</b></span>
              <span className="news-image-caption">{copy.caption}</span>
            </div>
            <div className="news-feature-copy">
              <div className="news-item-meta">
                <span>{featured.category}</span><time dateTime={featured.publishedAt}>{featured.date}</time>
              </div>
              <h2>{featured.title}</h2>
              <p>{featured.summary}</p>
              <div className="news-feature-foot">
                <span>{featured.readingTime} {copy.reading}</span>
              </div>
            </div>
          </article>
          {moreArticles.length > 0 && (
            <section className="news-latest">
              <div className="news-latest-heading">
                <div><span>{copy.kicker}</span><h2>{copy.latestTitle}</h2></div>
                <p>{copy.latestIntro}</p>
              </div>
              <div className="news-latest-list">
                {moreArticles.map((item, index) => (
                  <article key={item.id}>
                    <span className="news-latest-number">{String(index + 2).padStart(2, "0")}</span>
                    <div className="news-latest-image">
                      <Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 800px) 35vw, 240px"/>
                    </div>
                    <div className="news-latest-copy">
                      <div className="news-item-meta"><span>{item.category}</span><time dateTime={item.publishedAt}>{item.date}</time></div>
                      <h3>{item.title}</h3>
                      <p>{item.summary}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      ) : <p className="container news-empty">{copy.empty}</p>}
    </main>
  );
}

export function MediaPage({ locale = "fr" }: { locale?: Locale }) {
  const t = getMessages(locale);
  const categories = [t("media.photos"),t("media.meetings"),t("media.youth"),t("media.women"),t("media.territories"),t("media.innovation")];
  const copy = editorialCopy[locale].media;
  const media = [
    ["/images/activities/congress.jpg", copy.captions[0]],
    ["/images/activities/conference.jpg", copy.captions[1]],
    ["/images/youth/young-entrepreneurs.jpg", copy.captions[2]],
    ["/images/women/women-entrepreneurs.jpg", copy.captions[3]],
    ["/images/development/agriculture.jpg", copy.captions[4]],
    ["/images/development/technology.jpg", copy.captions[5]],
  ];
  return (
    <main className="media-experience">
      <section className="container media-intro">
        <div><span>{copy.kicker}</span><h2>{copy.title}</h2></div>
        <p>{copy.intro}</p>
      </section>
      <nav className="media-filter" aria-label={copy.filterLabel}><div className="container">{categories.map((category) => <span key={category}>{category}</span>)}</div></nav>
      <section className="container media-mosaic">{media.map(([image,caption],index) => (
        <figure className={index === 0 ? "media-wide" : index === 3 ? "media-tall" : ""} key={caption}>
          <Image src={image} alt={`${caption}, ${copy.caption}`} fill sizes="(max-width:800px) 100vw, 50vw"/>
          <figcaption><span>0{index + 1}</span>{caption}<small>{copy.caption}</small></figcaption>
        </figure>
      ))}</section>
    </main>
  );
}

export function CommuniquesPage({ locale = "fr" }: { locale?: Locale }) {
  const t = getMessages(locale);
  const copy = editorialCopy[locale].communiques;
  const formats = [
    ["01",t("communiques.press"),t("communiques.pressCopy")],
    ["02",t("communiques.institutional"),t("communiques.institutionalCopy")],
    ["03",t("communiques.notes"),t("communiques.notesCopy")],
  ];
  return (
    <main className="container communiques-page">
      <div className="communique-feature">
        <span>{copy.kicker}</span>
        <h1>{copy.title}</h1>
        <p>{copy.intro}</p>
      </div>
      <div className="publication-types">{formats.map(([number,title,description]) => (
        <article key={number}><b>{number}</b><div><span>{copy.publicationType}</span><h3>{title}</h3><p>{description}</p></div></article>
      ))}</div>
      <p className="publication-integrity-note">{copy.integrity}</p>
    </main>
  );
}

export function SpeechesPage({ locale = "fr" }: { locale?: Locale }) {
  const t = getMessages(locale);
  const copy = editorialCopy[locale].speeches;
  const formats = [
    ["01",t("speeches.addresses"),t("speeches.addressesCopy")],
    ["02",t("speeches.declarations"),t("speeches.declarationsCopy")],
    ["03",t("speeches.public"),t("speeches.publicCopy")],
  ];
  return (
    <main className="container speeches-page">
      <div className="speeches-feature">
        <span>{copy.kicker}</span>
        <h1>{copy.title}</h1>
        <p>{copy.intro}</p>
      </div>
      <div className="publication-types speeches-types">{formats.map(([number,title,description]) => (
        <article key={number}><b>{number}</b><div><span>{copy.format}</span><h3>{title}</h3><p>{description}</p></div></article>
      ))}</div>
      <p className="publication-integrity-note">{copy.integrity}</p>
    </main>
  );
}
