import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getLocalizedNews } from "@/data/news";
import { provinces } from "@/data/provinces";
import { getMessages } from "@/i18n/messages";
import type { Locale } from "@/i18n/config";

function resolvePostUrl(value: string | undefined, variableName: string) {
  const postUrl = value?.trim();
  if (!postUrl) return undefined;

  let url: URL;
  try {
    url = new URL(postUrl);
  } catch {
    throw new Error(`${variableName} must be an absolute HTTP or HTTPS URL.`);
  }

  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error(`${variableName} must use HTTP or HTTPS.`);
  }

  return url.toString();
}

const contactPostUrl = resolvePostUrl(
  process.env.NEXT_PUBLIC_CONTACT_FORM_POST_URL,
  "NEXT_PUBLIC_CONTACT_FORM_POST_URL",
);
const membershipPostUrl = resolvePostUrl(
  process.env.NEXT_PUBLIC_MEMBERSHIP_FORM_POST_URL,
  "NEXT_PUBLIC_MEMBERSHIP_FORM_POST_URL",
);

export function MembershipPage({ prefix, locale = "fr" }: { prefix: string; locale?: Locale }) {
  const t = getMessages(locale);
  return (
    <section className="container form-page membership-form-page">
      <div className="form-page-aside">
        <span className="form-page-kicker">Engagement · Adhésion</span>
        <h2>{t("forms.membershipTitle")}</h2>
        <p>Faire entendre ses idées, mettre ses compétences au service de la nation et participer à une dynamique d&apos;engagement collectif.</p>
        <div className="form-page-values">
          <div><b>01</b><span>Faire entendre sa voix</span></div>
          <div><b>02</b><span>Mettre ses compétences en partage</span></div>
          <div><b>03</b><span>Agir pour l&apos;avenir commun</span></div>
        </div>
      </div>
      <form
        action={membershipPostUrl}
        method="post"
        aria-labelledby="membership-form-title"
        aria-describedby="membership-form-status"
      >
        <div className="form-page-heading">
          <span>Adhésion · Demande en ligne</span>
          <h3 id="membership-form-title">{t("forms.membershipHeading")}</h3>
        </div>
        <fieldset className="form-page-fields" disabled={!membershipPostUrl} aria-label="Informations d’adhésion">
          <input type="hidden" name="formType" value="membership"/>
          <label htmlFor="membership-name">
            Nom complet
            <input id="membership-name" name="fullName" type="text" autoComplete="name" required/>
          </label>
          <label htmlFor="membership-phone">
            Téléphone
            <input id="membership-phone" name="phone" type="tel" autoComplete="tel" required/>
          </label>
          <label htmlFor="membership-email">
            Adresse e-mail (facultative)
            <input id="membership-email" name="email" type="email" autoComplete="email"/>
          </label>
          <label htmlFor="membership-province">
            Province
            <select id="membership-province" name="province" defaultValue="" required>
              <option value="" disabled>Choisir une province</option>
              {provinces.map((province) => <option key={province} value={province}>{province}</option>)}
            </select>
          </label>
          <label htmlFor="membership-locality">
            Ville ou territoire
            <input id="membership-locality" name="locality" type="text" autoComplete="address-level2" required/>
          </label>
          <label htmlFor="membership-interest">
            Domaine d&apos;engagement (facultatif)
            <select id="membership-interest" name="interest" defaultValue="">
              <option value="">Choisir un domaine</option>
              <option value="local-activities">Activités locales</option>
              <option value="youth">Jeunesse</option>
              <option value="women">Femmes</option>
              <option value="development">Développement</option>
              <option value="communications">Communication</option>
              <option value="other">Autre</option>
            </select>
          </label>
          <label className="form-field-wide" htmlFor="membership-message">
            Message (facultatif)
            <textarea id="membership-message" name="message" rows={4} maxLength={3000}/>
          </label>
          <label className="checkbox form-field-wide" htmlFor="membership-consent">
            <input id="membership-consent" name="privacyConsent" type="checkbox" value="yes" required/>
            <span>J’accepte que mes informations soient utilisées pour traiter ma demande et j’ai lu la <Link href={`${prefix}/politique-de-confidentialite`}>politique de confidentialité</Link>.</span>
          </label>
        </fieldset>
        <p className={`form-page-status${membershipPostUrl ? " is-available" : ""}`} id="membership-form-status" role="status">
          {membershipPostUrl
            ? "Le canal de réception est configuré. Votre demande sera transmise à l’organisme indiqué."
            : "Le canal de réception n’est pas encore configuré. Les champs et l’envoi sont désactivés ; aucune information n’est recueillie."}
        </p>
        <button className="button button-primary" type="submit" disabled={!membershipPostUrl}>
          {membershipPostUrl ? "Envoyer ma demande" : "Envoi indisponible"} <ArrowRight size={18}/>
        </button>
      </form>
    </section>
  );
}

export function ContactPage({ prefix, locale = "fr" }: { prefix: string; locale?: Locale }) {
  const t = getMessages(locale);
  return (
    <section className="container form-page contact-form-page">
      <div className="form-page-aside">
        <span className="form-page-kicker">Échange · Information</span>
        <h2>{t("forms.contactTitle")}</h2>
        <p>Une question, une proposition ou une demande d&apos;information ? Le Secrétariat général est le point de contact institutionnel.</p>
        <div className="form-page-contact-note"><span>Contact institutionnel</span><strong>Secrétariat général</strong><small>Union pour la Nation Congolaise</small></div>
      </div>
      <form
        action={contactPostUrl}
        method="post"
        aria-labelledby="contact-form-title"
        aria-describedby="contact-form-status"
      >
        <div className="form-page-heading">
          <span>Contact · Demande d’information</span>
          <h3 id="contact-form-title">{t("forms.contactHeading")}</h3>
        </div>
        <fieldset className="form-page-fields" disabled={!contactPostUrl} aria-label="Informations de contact">
          <input type="hidden" name="formType" value="contact"/>
          <label htmlFor="contact-name">
            Nom complet
            <input id="contact-name" name="fullName" type="text" autoComplete="name" required/>
          </label>
          <label htmlFor="contact-email">
            Adresse e-mail
            <input id="contact-email" name="email" type="email" autoComplete="email" required/>
          </label>
          <label htmlFor="contact-phone">
            Téléphone (facultatif)
            <input id="contact-phone" name="phone" type="tel" autoComplete="tel"/>
          </label>
          <label htmlFor="contact-organization">
            Organisation (facultatif)
            <input id="contact-organization" name="organization" type="text" autoComplete="organization"/>
          </label>
          <label className="form-field-wide" htmlFor="contact-subject">
            Sujet
            <select id="contact-subject" name="subject" defaultValue="" required>
              <option value="" disabled>Choisir un sujet</option>
              <option value="general">Demande d’information</option>
              <option value="press">Presse et médias</option>
              <option value="structures">Structures territoriales</option>
              <option value="partnership">Proposition ou partenariat</option>
              <option value="other">Autre</option>
            </select>
          </label>
          <label className="form-field-wide" htmlFor="contact-message">
            Votre message
            <textarea id="contact-message" name="message" rows={5} maxLength={5000} required/>
          </label>
          <label className="checkbox form-field-wide" htmlFor="contact-consent">
            <input id="contact-consent" name="privacyConsent" type="checkbox" value="yes" required/>
            <span>J’accepte que mes informations soient utilisées pour répondre à ma demande et j’ai lu la <Link href={`${prefix}/politique-de-confidentialite`}>politique de confidentialité</Link>.</span>
          </label>
        </fieldset>
        <p className={`form-page-status${contactPostUrl ? " is-available" : ""}`} id="contact-form-status" role="status">
          {contactPostUrl
            ? "Le canal de réception est configuré. Votre demande sera transmise à l’organisme indiqué."
            : "Le canal de réception n’est pas encore configuré. Les champs et l’envoi sont désactivés ; aucune information n’est recueillie."}
        </p>
        <button className="button button-primary" type="submit" disabled={!contactPostUrl}>
          {contactPostUrl ? "Envoyer le message" : "Envoi indisponible"} <ArrowRight size={18}/>
        </button>
      </form>
    </section>
  );
}

const searchablePages = [
  { title: "Le Parti", href: "/le-parti", description: "Histoire, vision, direction et organisation de l’UNC." },
  { title: "Notre histoire", href: "/le-parti/histoire", description: "Repères historiques et étapes documentées du parcours de l’UNC." },
  { title: "Notre vision", href: "/le-parti/vision", description: "Principes et orientations pour une République unie et solidaire." },
  { title: "Projet de société", href: "/le-parti/projet-de-societe", description: "Priorités et propositions pour l’avenir national." },
  { title: "Présidence nationale", href: "/le-parti/direction", description: "La présidence et les organes de l’Union pour la Nation Congolaise." },
  { title: "Organisation", href: "/le-parti/organisation", description: "Organisation nationale et structures territoriales." },
  { title: "Jeunesse", href: "/nos-actions/jeunesse", description: "Engagements en faveur des compétences et initiatives des jeunes." },
  { title: "Femmes", href: "/nos-actions/femmes", description: "Participation et opportunités pour les femmes." },
  { title: "Développement", href: "/nos-actions/developpement", description: "Économie productive et développement ancré dans les territoires." },
  { title: "Structures", href: "/structures", description: "Structures de l’UNC en République démocratique du Congo." },
  { title: "Agenda", href: "/agenda", description: "Formats de rencontre et activités annoncées par l’UNC." },
  { title: "Ressources", href: "/ressources", description: "Repères documentaires et types de ressources institutionnelles." },
];

function normalizeSearchText(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export function SearchPage({ prefix, query = "", locale = "fr" }: { prefix: string; query?: string; locale?: Locale }) {
  const t = getMessages(locale);
  const news = getLocalizedNews(locale);
  const normalizedQuery = normalizeSearchText(query.trim());
  const pageResults = normalizedQuery
    ? searchablePages.filter((item) =>
        normalizeSearchText(`${item.title} ${item.description}`).includes(normalizedQuery),
      )
    : [];
  const newsResults = normalizedQuery
    ? news
        .map((item, index) => ({ ...item, index }))
        .filter((item) =>
          normalizeSearchText(`${item.title} ${item.summary} ${item.category}`).includes(normalizedQuery),
        )
    : [];

  return (
    <main className="container search-page">
      <div className="search-page-intro"><span>{t("search.explore")}</span><h2>{t("search.title")}</h2><p>{t("search.copy")}</p></div>
      <form action={`${prefix}/recherche`} method="get" role="search"><input aria-label={t("search.aria")} name="q" placeholder={t("search.placeholder")} defaultValue={query}/><button className="button button-primary">{t("common.search")} <ArrowRight size={18}/></button></form>
      {normalizedQuery ? (
        <section className="search-results" aria-live="polite">
          <h3>{pageResults.length + newsResults.length} résultat{pageResults.length + newsResults.length > 1 ? "s" : ""} pour « {query.trim()} »</h3>
          {[...pageResults.map((item) => ({ ...item, href: `${prefix}${item.href}` })),
            ...newsResults.map((item) => ({
              title: item.title,
              description: item.summary,
              href: `${prefix}/actualites/article-${item.index + 1}`,
            }))].map((item) => (
            <article key={item.href}>
              <div><h4>{item.title}</h4><p>{item.description}</p></div>
              <Link href={item.href} aria-label={`Ouvrir : ${item.title}`}><ArrowRight size={18}/></Link>
            </article>
          ))}
          {pageResults.length + newsResults.length === 0 && <p>Aucun résultat. Essayez un autre mot-clé.</p>}
        </section>
      ) : (
        <nav className="search-page-topics" aria-label="Thèmes à explorer">
          <Link href={`${prefix}/le-parti/histoire`}>Histoire</Link>
          <Link href={`${prefix}/le-parti/vision`}>Vision</Link>
          <Link href={`${prefix}/nos-actions/developpement`}>Actions</Link>
          <Link href={`${prefix}/structures`}>Structures</Link>
          <Link href={`${prefix}/actualites`}>Actualités</Link>
        </nav>
      )}
    </main>
  );
}
