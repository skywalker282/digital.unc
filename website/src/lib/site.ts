import type { Locale } from "@/i18n/config";

export const siteName = "Union pour la Nation Congolaise";
const siteDescriptions: Record<Locale, string> = {
  fr: "Site officiel de l’Union pour la Nation Congolaise : histoire, direction nationale, organes, élus et actualités.",
  en: "Official website of the Union for the Congolese Nation: history, national leadership, bodies, elected representatives and news.",
  ln: "Site officiel ya Union pour la Nation Congolaise: lisolo, boyangeli ya ekolo, bibongiseli, bamonisami mpe bansango.",
  sw: "Tovuti rasmi ya Umoja wa Taifa la Kongo: historia, uongozi wa kitaifa, vyombo, wawakilishi waliochaguliwa na habari.",
  kg: "Site ya Leta ya Union pour la Nation Congolaise: makala, bulanda ya nsi, bimanzi, bantu baponi mpi bansangu.",
  lu: "Site wa Leta wa Union pour la Nation Congolaise: historia, bulongolodi bua ditunga, bikondo, baponi ne makani.",
};

export const siteDescription = siteDescriptions.fr;

export function getSiteDescription(locale: Locale): string {
  return siteDescriptions[locale];
}

const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://unc.salemcapital.cd";

export const siteUrl = configuredSiteUrl
  ? new URL(configuredSiteUrl)
  : undefined;

if (siteUrl && siteUrl.protocol !== "https:" && siteUrl.protocol !== "http:") {
  throw new Error("NEXT_PUBLIC_SITE_URL must use HTTP or HTTPS.");
}

const configuredStrapiUrl =
  process.env.NEXT_PUBLIC_STRAPI_URL?.trim() || "https://coreunc.salemcapital.cd";

const parsedStrapiUrl = new URL(configuredStrapiUrl);

if (parsedStrapiUrl.protocol !== "https:" && parsedStrapiUrl.protocol !== "http:") {
  throw new Error("NEXT_PUBLIC_STRAPI_URL must use HTTP or HTTPS.");
}

export const strapiApiUrl = parsedStrapiUrl.origin;

export const publicRoutes = [
  { path: "/fr", priority: 1 },
  { path: "/fr/le-parti/histoire", priority: 0.8 },
  { path: "/fr/le-parti/direction", priority: 0.7 },
  { path: "/fr/le-parti/organisation", priority: 0.7 },
  { path: "/fr/le-parti/secretariat-general", priority: 0.7 },
  { path: "/fr/nos-elus", priority: 0.7 },
  { path: "/fr/branches-specialisees", priority: 0.7 },
  { path: "/fr/interfederations/diaspora", priority: 0.6 },
  { path: "/fr/interfederations/rdc", priority: 0.6 },
  { path: "/fr/actualites", priority: 0.8 },
  { path: "/fr/ressources", priority: 0.6 },
  { path: "/fr/donner", priority: 0.5 },
  { path: "/fr/rejoindre", priority: 0.7 },
  { path: "/fr/contact", priority: 0.5 },
  { path: "/fr/mentions-legales", priority: 0.2 },
  { path: "/fr/politique-de-confidentialite", priority: 0.2 },
  { path: "/fr/accessibilite", priority: 0.3 },
] as const;
