"use client";

import Link from "next/link";
import Image from "next/image";
import type { Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

export function SiteFooter({ locale = "fr" }: { locale?: Locale }) {
  const prefix = `/${locale}`;
  const t = getMessages(locale);
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <Image src="/images/brand/logowhite.png" alt={t("common.uncOfficialLogo")} width={227} height={222}/>
          <p>{t("footer.vision")}</p>
          <span>{t("footer.motto")}</span>
        </div>
        <div className="footer-column footer-menu">
          <h3>{t("footer.menu")}</h3>
          <h4>{t("header.about")}</h4>
          <Link href={`${prefix}/le-parti/histoire`}>{t("header.history")}</Link>
          <Link href={`${prefix}/le-parti/direction`}>{t("header.president")}</Link>
          <Link href={`${prefix}/le-parti/secretariat-general`}>{t("header.secretary")}</Link>
          <Link href={`${prefix}/le-parti/organisation`}>{t("header.organs")}</Link>
          <Link href={`${prefix}/nos-elus`}>{t("header.elected")}</Link>
          <Link href={`${prefix}/branches-specialisees`}>{t("header.specializedBranches")}</Link>
          <h4>{t("header.interfederations")}</h4>
          <Link href={`${prefix}/interfederations/diaspora`}>{t("header.diaspora")}</Link>
          <Link href={`${prefix}/interfederations/rdc`}>{t("header.drc")}</Link>
          <Link href={`${prefix}/ressources`}>{t("header.documentation")}</Link>
          <Link href={`${prefix}/actualites`}>{t("header.news")}</Link>
        </div>
        <div className="footer-column">
          <h3>{t("footer.joinUs")}</h3>
          <Link href={`${prefix}/rejoindre`}>{t("header.membership")}</Link>
          <Link href={`${prefix}/contact`}>{t("header.contact")}</Link>
        </div>
        <div className="footer-column">
          <h3>{t("footer.followUs")}</h3>
          <div className="social-row">
            <a href="https://www.instagram.com/unc_compte_officiel" aria-label={t("footer.instagram")} target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="18" cy="6" r="1" fill="currentColor"/></svg>
            </a>
            <a href="https://x.com/uncrdc" aria-label={t("footer.x")} target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 3H22l-7.2 8.2L23 21h-6.2l-4.9-6.1L6.4 21H3.2l7.7-8.7L2.7 3h6.4l4.4 5.8L18.9 3Zm-1.1 16h1.7L8.1 4.9H6.3L17.8 19Z" fill="currentColor"/></svg>
            </a>
            <a href="https://www.tiktok.com/@unc_rdcofficiel" aria-label={t("footer.tiktok")} target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.6 7.2a6.8 6.8 0 0 1-4.1-1.4v8.1a6.1 6.1 0 1 1-5.3-6.1v3.2a2.9 2.9 0 1 0 2.1 2.8V2h3.2c.2 2.3 1.7 4.1 4.1 4.5v3.2Z" fill="currentColor"/></svg>
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {new Date().getFullYear()} Union pour la Nation Congolaise</span>
          <div><Link href={`${prefix}/mentions-legales`}>{t("footer.legal")}</Link><Link href={`${prefix}/politique-de-confidentialite`}>{t("footer.privacy")}</Link><Link href={`${prefix}/accessibilite`}>{t("footer.accessibility")}</Link></div>
        </div>
      </div>
    </footer>
  );
}
