import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { pageDescriptions, pageTitles } from "@/data/navigation";
import { news } from "@/data/news";
import { siteDescription, siteName, siteUrl } from "@/lib/site";
import { PageHero } from "@/components/PageHero";
import { StructuresPage } from "@/components/pages/StructuresPage";
import { HomePage } from "@/components/pages/HomePage";
import {
  PartyOverviewPage,
  HistoryPage,
  VisionPage,
  DirectionPage,
} from "@/components/pages/PartyPages";
import { OrganizationPage } from "@/components/pages/OrganizationPage";
import { ActionPage, DevelopmentPage } from "@/components/pages/ActionPages";
import {
  NewsPage,
  MediaPage,
  CommuniquesPage,
  SpeechesPage,
} from "@/components/pages/EditorialPages";
import {
  MembershipPage,
  ContactPage,
  SearchPage,
} from "@/components/pages/EngagementPages";
import {
  AgendaPage,
  ResourcesPage,
  GenericInstitutionalPage,
} from "@/components/pages/InstitutionalPages";

type LocalizedPageParams = {
  locale: string;
  slug?: string[];
};

export async function generateMetadata({
  params,
}: {
  params: Promise<LocalizedPageParams>;
}): Promise<Metadata> {
  const { locale, slug = [] } = await params;
  const validRoute = isLocale(locale) && (slug.length === 0 || isSupportedRoute(slug));
  const articleMatch = slug[0] === "actualites" ? slug[1]?.match(/^article-(\d+)$/) : null;
  const article = articleMatch ? news[Number(articleMatch[1]) - 1] : undefined;
  const route = slug.join("/");
  const title = slug.length === 0
    ? undefined
    : article?.title ?? pageTitles[slug.at(-1) ?? ""];
  const description = article?.summary ?? pageDescriptions[route] ?? siteDescription;
  const canonicalPath = `/fr${slug.length ? `/${slug.join("/")}` : ""}`;
  const canonicalUrl = siteUrl ? new URL(canonicalPath, siteUrl).toString() : undefined;
  const socialImage = siteUrl
    ? new URL(article?.image ?? "/images/hero/home-hero.jpg", siteUrl).toString()
    : undefined;
  const shouldIndex = locale === "fr" && validRoute && slug[0] !== "recherche";

  return {
    ...(title ? { title } : {}),
    description,
    ...(canonicalUrl ? { alternates: { canonical: canonicalUrl } } : {}),
    openGraph: {
      type: article ? "article" : "website",
      siteName,
      title: title ? `${title} | UNC` : siteName,
      description,
      locale: "fr_CD",
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
      ...(socialImage ? { images: [{ url: socialImage, alt: siteName }] } : {}),
    },
    twitter: {
      card: socialImage ? "summary_large_image" : "summary",
      title: title ? `${title} | UNC` : siteName,
      description,
      ...(socialImage ? { images: [socialImage] } : {}),
    },
    robots: {
      index: shouldIndex,
      follow: validRoute,
      googleBot: {
        index: shouldIndex,
        follow: validRoute,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export default async function LocalizedPage({
  params,
  searchParams,
}: {
  params: Promise<LocalizedPageParams>;
  searchParams: Promise<{ q?: string | string[]; rubrique?: string | string[] }>;
}) {
  const { locale, slug = [] } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const prefix = `/${locale}`;

  if (slug.length === 0) {
    return <HomePage prefix={prefix}/>;
  }

  if (!isSupportedRoute(slug)) {
    notFound();
  }

  const routeSearchParams: Awaited<typeof searchParams> = ["recherche", "actualites"].includes(slug[0])
    ? await searchParams
    : {};
  const searchQuery = routeSearchParams.q;
  const query = Array.isArray(searchQuery) ? searchQuery[0] ?? "" : searchQuery ?? "";
  const categoryParam = routeSearchParams.rubrique;
  const categorySlug = Array.isArray(categoryParam)
    ? categoryParam[0]
    : categoryParam;

  if (slug[0] === "structures") {
    return <StructuresPage/>;
  }

  if (slug[0] === "le-parti" && slug.length === 1) {
    return <PartyOverviewPage prefix={prefix}/>;
  }

  if (slug[0] === "nos-actions" && slug[1] === "developpement") {
    return <DevelopmentPage prefix={prefix}/>;
  }

  return (
    <>
      {!usesCustomHero(slug) && <PageHero slug={slug} prefix={prefix}/>}
      <ContentPage slug={slug} prefix={prefix} query={query} categorySlug={categorySlug}/>
    </>
  );
}

function usesCustomHero(slug: string[]) {
  if (slug[0] === "nos-actions") return true;
  if (slug[0] === "le-parti" && slug[1] === "histoire") return true;
  if (slug[0] === "actualites") {
    return true;
  }
  return false;
}

function isSupportedRoute(slug: string[]) {
  if (slug[0] === "le-parti") {
    return slug.length === 1 || ["histoire","vision","projet-de-societe","direction","organisation"].includes(slug[1]);
  }
  if (slug[0] === "nos-actions") {
    return slug.length === 2 && ["jeunesse","femmes","developpement"].includes(slug[1]);
  }
  if (slug[0] === "structures") {
    return slug.length === 1;
  }
  if (slug[0] === "actualites") {
    const articleNumber = Number(slug[1]?.slice(8));
    return slug.length === 1 ||
      ["communiques","discours"].includes(slug[1]) ||
      (slug.length === 2 &&
        /^article-\d+$/.test(slug[1]) &&
        articleNumber >= 1 &&
        articleNumber <= news.length);
  }

  return slug.length === 1 && [
    "medias","agenda","ressources","rejoindre","contact","recherche",
    "mentions-legales","politique-de-confidentialite","accessibilite",
  ].includes(slug[0]);
}

function ContentPage({
  slug,
  prefix,
  query,
  categorySlug,
}: {
  slug: string[];
  prefix: string;
  query: string;
  categorySlug?: string;
}) {
  if (slug[0] === "le-parti") {
    const section = slug[1];
    if (section === "histoire") return <HistoryPage prefix={prefix}/>;
    if (section === "vision") return <VisionPage prefix={prefix}/>;
    if (section === "direction") return <DirectionPage/>;
    if (section === "organisation") return <OrganizationPage/>;
  }

  if (slug[0] === "nos-actions") {
    if (slug[1] === "jeunesse") return <ActionPage kind="youth" prefix={prefix}/>;
    if (slug[1] === "femmes") return <ActionPage kind="women" prefix={prefix}/>;
  }

  if (slug[0] === "actualites") {
    if (slug[1] === "communiques") return <CommuniquesPage/>;
    if (slug[1] === "discours") return <SpeechesPage/>;
    if (slug.length === 2 && /^article-\d+$/.test(slug[1])) {
      return <NewsPage prefix={prefix} articleIndex={Number(slug[1].slice(8))}/>;
    }
    return <NewsPage prefix={prefix} categorySlug={categorySlug}/>;
  }

  if (slug[0] === "medias") return <MediaPage/>;
  if (slug[0] === "agenda") return <AgendaPage/>;
  if (slug[0] === "ressources") return <ResourcesPage/>;
  if (slug[0] === "rejoindre") return <MembershipPage prefix={prefix}/>;
  if (slug[0] === "contact") return <ContactPage prefix={prefix}/>;
  if (slug[0] === "recherche") return <SearchPage prefix={prefix} query={query}/>;

  return <GenericInstitutionalPage slug={slug} prefix={prefix}/>;
}
