# UNC — Union pour la Nation Congolaise

Site institutionnel de l’Union pour la Nation Congolaise, construit avec Next.js, React, TypeScript et Tailwind CSS.

## Direction visuelle

- Identité institutionnelle rouge, blanc et charbon
- Cartes et composants aux angles arrondis
- Typographie Manrope et Inter
- Photographie éditoriale locale
- Mise en page asymétrique, structurée et responsive
- Composants accessibles avec navigation au clavier
- Loader plein écran rouge avec logo UNC et réseaux sociaux, affiché pendant
  trois secondes à chaque rechargement
- Support des racines FR, EN, LN, SW, KG et LU

## Navigation et contenu

Le menu principal regroupe les pages « Qui sommes-nous », Organes, Nos élus,
Branches spécialisées, Interfédérations, Documentation, Actualités et Contact.
Les anciennes rubriques restent accessibles depuis le pied de page ou les pages
institutionnelles.

- Les profils du Président national et du Secrétaire général présentent leur
  parcours, leurs orientations et leurs coordonnées publiques vérifiées.
- La page Organes présente le Congrès, la Direction politique nationale, le
  Président national, le Conseil national, le Secrétariat politique national et
  l’Inspection générale.
- Nos élus affiche des chiffres par province et catégorie, sans liste nominative.
- Les neuf branches spécialisées et les interfédérations en RDC et dans la
  diaspora disposent de pages dédiées.
- La documentation est prévue pour les statuts, le règlement intérieur, les
  déclarations politiques, les communiqués et les décisions du Président
  national.
- Les pages Actualités, médias, agenda, structures et engagements historiques
  restent disponibles.

Les chiffres d’élus, les coordonnées en `example.org` et les visuels de
remplacement sont des données de démonstration. Les documents officiels ne sont
pas simulés : lecture, aperçu de première page et téléchargement s’activent à
partir du dépôt des fichiers validés. Les sources et licences des images locales
sont consignées dans `public/images/IMAGE-CREDITS.md`.

Le pied de page conserve un rouge lumineux, avec de grands coins supérieurs
arrondis qui laissent apparaître l’arrière-plan de la section précédente, un
anneau en haut à droite et les grandes initiales UNC en filigrane blanc discret
en bas à gauche. Le bouton « Je donne » a un fond blanc et un texte rouge;
« J’adhère » et les autres textes ainsi que le logo restent blancs.
La section d’engagement « La nation se construit avec vous » utilise un fond
neutre clair avant le pied de page rouge. La page 404 affiche le zéro sans logo.
Les sections finales de chaque page conservent une marge de sécurité pour
empêcher le chevauchement du pied de page de masquer leur contenu.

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

## MyUNC sign-in

La page de connexion MyUNC associe un panneau éditorial photographique aux
couleurs et à la typographie du site, avec un formulaire responsive et accessible.
The localized sign-in page is available at `/app/login` (French by default) and
`/{locale}/app/login`. It authenticates through Strapi's
`/api/auth/local` endpoint; set `NEXT_PUBLIC_STRAPI_URL` to the Strapi origin
when it differs from `https://coreunc.salemcapital.cd`. The Strapi CORS
configuration must allow the public website origin with credentials so the
HttpOnly session cookie can be issued. Successful sign-in returns to
`/app/dashboard`, which remains outside this website's route implementation.
