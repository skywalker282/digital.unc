import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { siteUrl } from "@/lib/site";
import { getMessages } from "@/i18n/messages";

export function SiteFooter({ locale = "fr" }: { locale?: Locale }) {
  const prefix = `/${locale}`;
  const t = getMessages(locale);
  return (
    <footer className="site-footer">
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
          <Link href={`${prefix}/le-parti/direction`}>{t("footer.presidence")}</Link>
          <Link href={`${prefix}/ressources`}>{t("footer.documents")}</Link>
        </div>
        <div>
          <h3>{t("footer.commitments")}</h3>
          <Link href={`${prefix}/nos-actions/jeunesse`}>{t("footer.youth")}</Link>
          <Link href={`${prefix}/nos-actions/femmes`}>{t("footer.women")}</Link>
          <Link href={`${prefix}/nos-actions/developpement`}>{t("footer.development")}</Link>
          <Link href={`${prefix}/structures`}>{t("footer.structures")}</Link>
        </div>
        <div className="footer-contact">
          <h3>{t("footer.action")}</h3>
          <p>{t("footer.actionCopy")}</p>
          <Link href={`${prefix}/rejoindre`} className="footer-action">{t("common.join")} <ArrowUpRight size={18}/></Link>
          <Link href={`${prefix}/contact`} className="footer-contact-link">{t("footer.contactUnc")} <ArrowRight size={16}/></Link>
          <a href={siteUrl?.toString() ?? "https://unc.salemcapital.cd"} className="footer-site-url">unc.cd <ArrowUpRight size={15}/></a>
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
