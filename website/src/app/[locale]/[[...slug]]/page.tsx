import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { getPageDescription, getPageTitle } from "@/data/navigation";
import { getSiteDescription, siteName, siteUrl } from "@/lib/site";
import { PageHero } from "@/components/PageHero";
import { HomePage } from "@/components/pages/HomePage";
import {
  HistoryPage,
  DirectionPage,
  SecretaryGeneralPage,
} from "@/components/pages/PartyPages";
import { OrganizationPage } from "@/components/pages/OrganizationPage";
import {
  ElectedOfficialsPage,
  InterfederationPage,
  SpecializedBranchesPage,
} from "@/components/pages/PoliticalPages";
import { NewsPage } from "@/components/pages/EditorialPages";
import {
  MembershipPage,
  ContactPage,
  SearchPage,
} from "@/components/pages/EngagementPages";
import { ResourcesPage, GenericInstitutionalPage } from "@/components/pages/InstitutionalPages";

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
  const validLocale = isLocale(locale);
  const validRoute = validLocale && (slug.length === 0 || isSupportedRoute(slug));
  const route = slug.join("/");
  const title = slug.length === 0 || !validLocale
    ? undefined
    : getPageTitle(slug.at(-1) ?? "", locale);
  const description = validLocale
    ? getPageDescription(route, locale) || getSiteDescription(locale)
    : getSiteDescription("fr");
  const canonicalPath = `/fr${slug.length ? `/${slug.join("/")}` : ""}`;
  const canonicalUrl = siteUrl ? new URL(canonicalPath, siteUrl).toString() : undefined;
  const socialImage = siteUrl
    ? new URL("/images/hero/home-hero.jpg", siteUrl).toString()
    : undefined;
  const shouldIndex = locale === "fr" && validRoute && slug[0] !== "recherche";

  return {
    ...(title ? { title } : {}),
    description,
    ...(canonicalUrl ? { alternates: { canonical: canonicalUrl } } : {}),
    openGraph: {
      type: "website",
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
    return <HomePage prefix={prefix} locale={locale as Locale}/>;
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

  return (
    <>
      {!usesCustomHero(slug) && <PageHero slug={slug} prefix={prefix} locale={locale as Locale}/>}
      <ContentPage slug={slug} prefix={prefix} query={query} categorySlug={categorySlug} locale={locale as Locale}/>
    </>
  );
}

function usesCustomHero(slug: string[]) {
  if (slug[0] === "le-parti" && slug[1] === "histoire") return true;
  if (slug[0] === "le-parti" && ["direction","secretariat-general","organisation"].includes(slug[1])) return true;
  if (["nos-elus","branches-specialisees","interfederations","ressources"].includes(slug[0])) return true;
  if (slug[0] === "actualites") {
    return true;
  }
  return false;
}

function isSupportedRoute(slug: string[]) {
  if (slug[0] === "le-parti") {
    return slug.length === 2 && ["histoire","direction","secretariat-general","organisation"].includes(slug[1]);
  }
  if (slug[0] === "interfederations") {
    return slug.length === 2 && ["diaspora","rdc"].includes(slug[1]);
  }
  if (slug[0] === "actualites") {
    return slug.length === 1;
  }

  return slug.length === 1 && [
    "ressources","donner","rejoindre","contact","recherche",
    "nos-elus","branches-specialisees","mentions-legales","politique-de-confidentialite","accessibilite",
  ].includes(slug[0]);
}

function ContentPage({
  slug,
  prefix,
  query,
  categorySlug,
  locale,
}: {
  slug: string[];
  prefix: string;
  query: string;
  categorySlug?: string;
  locale: Locale;
}) {
  if (slug[0] === "le-parti") {
    const section = slug[1];
    if (section === "histoire") return <HistoryPage prefix={prefix} locale={locale}/>;
    if (section === "direction") return <DirectionPage locale={locale}/>;
    if (section === "secretariat-general") return <SecretaryGeneralPage locale={locale}/>;
    if (section === "organisation") return <OrganizationPage/>;
  }

  if (slug[0] === "actualites") {
    return <NewsPage prefix={prefix} categorySlug={categorySlug} locale={locale}/>;
  }

  if (slug[0] === "ressources") return <ResourcesPage locale={locale}/>;
  if (slug[0] === "nos-elus") return <ElectedOfficialsPage locale={locale}/>;
  if (slug[0] === "branches-specialisees") return <SpecializedBranchesPage/>;
  if (slug[0] === "interfederations") return <InterfederationPage region={slug[1] as "rdc" | "diaspora"} locale={locale}/>;
  if (slug[0] === "rejoindre") return <MembershipPage prefix={prefix} locale={locale}/>;
  if (slug[0] === "contact") return <ContactPage prefix={prefix} locale={locale}/>;
  if (slug[0] === "recherche") return <SearchPage prefix={prefix} query={query} locale={locale}/>;

  return <GenericInstitutionalPage slug={slug} prefix={prefix} locale={locale}/>;
}
