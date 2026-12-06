import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

export function SiteFooter({ locale = "fr" }: { locale?: Locale }) {
  const prefix = `/${locale}`;
  const t = getMessages(locale);
  return (
    <footer className="site-footer">
      <div className="footer-art" aria-hidden="true">
        <span className="footer-monogram">UNC</span>
      </div>
      <div className="container footer-top">
        <div className="footer-brand">
          <Image src="/images/brand/logo.png" alt={t("common.uncOfficialLogo")} width={227} height={222}/>
          <p>{t("footer.vision")}</p>
          <span>{t("footer.motto")}</span>
        </div>
        <div>
          <h3>{t("footer.institution")}</h3>
          <Link href={`${prefix}/le-parti`}>{t("footer.party")}</Link>
          <Link href={`${prefix}/le-parti/histoire`}>{t("footer.history")}</Link>
          <Link href={`${prefix}/le-parti/vision`}>Notre vision</Link>
          <Link href={`${prefix}/le-parti/projet-de-societe`}>Projet de société</Link>
          <Link href={`${prefix}/le-parti/direction`}>{t("footer.presidence")}</Link>
          <Link href={`${prefix}/le-parti/secretariat-general`}>{t("header.secretary")}</Link>
          <Link href={`${prefix}/le-parti/organisation`}>{t("header.organs")}</Link>
          <Link href={`${prefix}/nos-elus`}>{t("header.elected")}</Link>
          <Link href={`${prefix}/branches-specialisees`}>{t("header.specializedBranches")}</Link>
        </div>
        <div>
          <h3>{t("footer.commitments")}</h3>
          <Link href={`${prefix}/nos-actions/jeunesse`}>{t("footer.youth")}</Link>
          <Link href={`${prefix}/nos-actions/femmes`}>{t("footer.women")}</Link>
          <Link href={`${prefix}/nos-actions/developpement`}>{t("footer.development")}</Link>
          <Link href={`${prefix}/structures`}>{t("footer.structures")}</Link>
          <Link href={`${prefix}/interfederations/rdc`}>{t("header.drc")}</Link>
          <Link href={`${prefix}/interfederations/diaspora`}>{t("header.diaspora")}</Link>
        </div>
        <div className="footer-contact">
          <h3>{t("footer.documents")}</h3>
          <Link href={`${prefix}/actualites`}>{t("header.news")}</Link>
          <Link href={`${prefix}/ressources`}>{t("header.documentation")}</Link>
          <Link href={`${prefix}/actualites/communiques`}>Communiqués</Link>
          <Link href={`${prefix}/actualites/discours`}>Discours</Link>
          <Link href={`${prefix}/medias`}>Médias</Link>
          <Link href={`${prefix}/agenda`}>Agenda</Link>
          <h3 className="footer-action-heading">{t("footer.action")}</h3>
          <p>{t("footer.actionCopy")}</p>
          <div className="footer-cta-group">
            <Link href={`${prefix}/donner`} className="footer-cta footer-cta-donate">{t("header.give")} <ArrowUpRight size={18}/></Link>
            <Link href={`${prefix}/rejoindre`} className="footer-cta footer-cta-membership">{t("header.membership")} <ArrowRight size={18}/></Link>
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
