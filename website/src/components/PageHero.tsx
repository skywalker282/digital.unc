import Link from "next/link";
import { getPageDescription, getPageTitle } from "@/data/navigation";
import { getMessages } from "@/i18n/messages";
import type { Locale } from "@/i18n/config";

export function PageHero({ slug, prefix, locale = "fr" }: { slug: string[]; prefix: string; locale?: Locale }) {
  const t = getMessages(locale);
  const title = getPageTitle(slug.at(-1) ?? "", locale) || t("hero.defaultTitle");
  const description =
    getPageDescription(slug.join("/"), locale) ||
    t("hero.defaultDescription");

  return (
    <section className="page-hero" data-section={slug[0]}>
      <div className="page-hero-geometry" aria-hidden="true">
        <div className="page-hero-grid"/>
        <div className="page-hero-disc"/>
        <div className="page-hero-mark">UNC</div>
        <div className="page-hero-slash"/>
      </div>
      <div className="container page-hero-content">
        <nav className="breadcrumbs" aria-label={t("hero.breadcrumb")}>
          <Link href={prefix}>{t("common.home")}</Link>
          {slug.map((part, index) => (
            <span key={`${part}-${index}`} aria-current={index === slug.length - 1 ? "page" : undefined}>
              <i aria-hidden="true">/</i>
              {getPageTitle(part, locale) || part}
            </span>
          ))}
        </nav>
        <p className="page-hero-kicker"><span/> {t("hero.kicker")}</p>
        <h1>{title}</h1>
        <p className="page-hero-description">{description}</p>
        <div className="page-hero-signature">
          <span>{t("home.competence")}</span><i>·</i><span>{t("home.solidarity")}</span><i>·</i><span>{t("home.work")}</span>
        </div>
      </div>
    </section>
  );
}
