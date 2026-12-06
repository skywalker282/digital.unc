export const siteName = "Union pour la Nation Congolaise";
export const siteDescription =
  "Site institutionnel de l’Union pour la Nation Congolaise : histoire, vision, engagements, structures et actualités.";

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
  { path: "/fr/le-parti", priority: 0.9 },
  { path: "/fr/le-parti/histoire", priority: 0.8 },
  { path: "/fr/le-parti/vision", priority: 0.8 },
  { path: "/fr/le-parti/projet-de-societe", priority: 0.7 },
  { path: "/fr/le-parti/direction", priority: 0.7 },
  { path: "/fr/le-parti/organisation", priority: 0.7 },
  { path: "/fr/nos-actions/jeunesse", priority: 0.8 },
  { path: "/fr/nos-actions/femmes", priority: 0.8 },
  { path: "/fr/nos-actions/developpement", priority: 0.8 },
  { path: "/fr/actualites", priority: 0.8 },
  { path: "/fr/actualites/communiques", priority: 0.6 },
  { path: "/fr/actualites/discours", priority: 0.6 },
  { path: "/fr/structures", priority: 0.8 },
  { path: "/fr/medias", priority: 0.6 },
  { path: "/fr/agenda", priority: 0.6 },
  { path: "/fr/ressources", priority: 0.6 },
  { path: "/fr/rejoindre", priority: 0.7 },
  { path: "/fr/contact", priority: 0.5 },
  { path: "/fr/mentions-legales", priority: 0.2 },
  { path: "/fr/politique-de-confidentialite", priority: 0.2 },
  { path: "/fr/accessibilite", priority: 0.3 },
] as const;
