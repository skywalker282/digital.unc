"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import { usePathname } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { isLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

export default function NotFound() {
  const pathname = usePathname();
  const pathLocale = pathname.split("/")[1];
  const locale = isLocale(pathLocale) ? pathLocale : "fr";
  const prefix = `/${locale}`;
  const t = getMessages(locale);

  return (
    <>
      <SiteHeader locale={locale}/>
      <main className="not-found">
        <div className="not-found-grid" aria-hidden="true">
          <span/><span/><span/><span/><span/>
        </div>
        <div className="not-found-red"/>
        <div className="container not-found-inner">
          <div className="not-found-code" aria-label={t("notFound.code")}>
            <span>4</span>
            <span>0</span>
            <span>4</span>
          </div>
          <div className="not-found-copy">
            <div className="not-found-kicker"><span/> {t("notFound.kicker")}</div>
            <h1>{t("notFound.heading")}</h1>
            <p>{t("notFound.copy")}</p>
            <div className="not-found-actions">
              <Link href={prefix} className="button button-primary">
                <ArrowLeft size={18}/> {t("notFound.returnHome")}
              </Link>
              <Link href={`${prefix}/recherche`} className="not-found-search">
                <Search size={17}/> {t("notFound.search")} <ArrowRight size={16}/>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter locale={locale}/>
    </>
  );
}
