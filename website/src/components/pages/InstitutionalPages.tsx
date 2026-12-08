import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteUrl } from "@/lib/site";
import { getMessages } from "@/i18n/messages";
import type { Locale } from "@/i18n/config";
import { ResourceLibrary } from "@/components/pages/ResourceLibrary";
import {
  getInstitutionalCopy,
  type InstitutionalCopyKey,
} from "@/i18n/institutionalCopy";

const institutionalContentKeys: Record<
  string,
  { heading: InstitutionalCopyKey; paragraphs: InstitutionalCopyKey[]; showSiteLink?: boolean }
> = {
  "nos-elus": {
    heading: "institutional.elus.heading",
    paragraphs: ["institutional.elus.paragraph1"],
  },
  donner: {
    heading: "institutional.donner.heading",
    paragraphs: ["institutional.donner.paragraph1"],
  },
  "projet-de-societe": {
    heading: "institutional.projet.heading",
    paragraphs: ["institutional.projet.paragraph1", "institutional.projet.paragraph2"],
  },
  "mentions-legales": {
    heading: "institutional.mentions.heading",
    paragraphs: ["institutional.mentions.paragraph1", "institutional.mentions.paragraph2"],
    showSiteLink: true,
  },
  "politique-de-confidentialite": {
    heading: "institutional.confidentialite.heading",
    paragraphs: [
      "institutional.confidentialite.paragraph1",
      "institutional.confidentialite.paragraph2",
      "institutional.confidentialite.paragraph3",
    ],
  },
  accessibilite: {
    heading: "institutional.accessibilite.heading",
    paragraphs: [
      "institutional.accessibilite.paragraph1",
      "institutional.accessibilite.paragraph2",
    ],
  },
};

export function AgendaPage({ locale = "fr" }: { locale?: Locale }) {
  const t = getMessages(locale);
  const copy = (key: InstitutionalCopyKey) => getInstitutionalCopy(locale, key);
  const formats = [
    ["01",t("agenda.national"),t("agenda.nationalCopy")],
    ["02",t("agenda.territorial"),t("agenda.territorialCopy")],
    ["03",t("agenda.institutional"),t("agenda.institutionalCopy")],
  ];
  return (
    <section className="container agenda-page">
      <div className="agenda-page-intro">
        <div><span>{copy("agenda.label")}</span><h2>{copy("agenda.titleFirst")}<br/><em>{copy("agenda.titleSecond")}</em></h2></div>
        <p>{copy("agenda.description")}</p>
        <div className="agenda-page-stamp" aria-hidden="true">RDC</div>
      </div>
      <div className="agenda-format-heading"><span>{copy("agenda.formats")}</span><p>{copy("agenda.calendar")}</p></div>
      <div className="agenda-list">{formats.map(([number,title,description])=>(
        <article key={number}>
          <span className="agenda-event-number">{number}</span>
          <div className="agenda-event-copy"><h3>{title}</h3><p>{description}</p></div>
          <ArrowRight className="agenda-event-mark" aria-hidden="true" size={19}/>
        </article>
      ))}</div>
    </section>
  );
}

export function ResourcesPage({ locale = "fr" }: { locale?: Locale }) {
  return <ResourceLibrary locale={locale}/>;
}

export function GenericInstitutionalPage({ slug, prefix, locale = "fr" }: { slug: string[]; prefix: string; locale?: Locale }) {
  const title = slug.at(-1) ?? "";
  const section = institutionalContentKeys[title];
  const headingKey = section?.heading ?? "institutional.default.heading";
  const paragraphKeys = section?.paragraphs ?? [
    "institutional.default.paragraph1",
    "institutional.default.paragraph2",
  ];
  const heading = getInstitutionalCopy(locale, headingKey);
  const paragraphs = paragraphKeys.map((key) => getInstitutionalCopy(locale, key));

  return (
    <main className="container generic-institutional-page">
      <div className="generic-institutional-heading">
        <span>{getInstitutionalCopy(locale, "institutional.kicker")}</span>
        <h2>{heading}</h2>
      </div>
      <div className="generic-institutional-copy">
        {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {section?.showSiteLink && (
          <a className="text-link legal-domain-link" href={siteUrl?.toString() ?? "https://unc.salemcapital.cd"}>
            {getInstitutionalCopy(locale, "institutional.visitSite")} <ArrowRight size={16}/>
          </a>
        )}
        <Link href={`${prefix}/contact`} className="text-link">{getInstitutionalCopy(locale, "institutional.contact")} <ArrowRight size={16}/></Link>
      </div>
      <div className="generic-institutional-mark" aria-hidden="true">RDC</div>
    </main>
  );
}
