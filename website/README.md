# UNC — Union pour la Nation Congolaise

Frontend institutionnel officiel construit avec Next.js, React, TypeScript et Tailwind CSS.

## Direction visuelle

- Identité institutionnelle rouge, blanc et charbon
- Géométrie nette sans arrondis
- Typographie Manrope et Inter
- Photographie éditoriale locale
- Mise en page asymétrique, structurée et responsive
- Composants accessibles avec navigation au clavier
- Support des racines FR, EN, LN, SW, KG et LU

## Contenu

Le site présente les sections institutionnelles suivantes:

- Le Parti, l'histoire, la vision, le projet de société
- Présidence nationale et organisation
- Jeunesse, femmes et développement économique
- Actualités, communiqués et discours
- Structures, provinces, médias et agenda
- Documents, adhésion, contact et recherche

Les éléments nominatifs, historiques ou institutionnels non validés ne sont pas publiés comme faits établis.

## Développement

```bash
npm install
npm run dev
```

## Production

```bash
npm run build
npm run start
```

The current canonical origin is `https://unc.salemcapital.cd`. Set
`NEXT_PUBLIC_SITE_URL` before building if the public domain changes. This
controls canonical and social URLs, and populates the sitemap and robots
sitemap reference. Do not use a preview or localhost URL for production.

The site currently presents French copy under all locale prefixes. Only the
French routes are indexed until reviewed translations are supplied.

## Form endpoints

The contact and membership forms submit with `POST`. Configure
`NEXT_PUBLIC_CONTACT_FORM_POST_URL` and
`NEXT_PUBLIC_MEMBERSHIP_FORM_POST_URL` as absolute HTTP(S) endpoints before
building or deploying. Each form stays disabled until its own endpoint is
configured. Use HTTPS in production and ensure the receiving service handles
consent and personal data appropriately.
