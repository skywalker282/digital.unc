import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { siteUrl } from "@/lib/site";

export function SiteFooter({ locale = "fr" }: { locale?: Locale }) {
  const prefix = `/${locale}`;
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <Image src="/images/brand/logo.png" alt="Logo officiel de l'UNC" width={227} height={222}/>
          <p>Une vision nationale fondée sur la compétence, la solidarité, le travail productif et le bien-être des citoyens.</p>
          <span>Fiers de notre nation. Déterminés par le progrès.</span>
        </div>
        <div>
          <h3>Institution</h3>
          <Link href={`${prefix}/le-parti`}>Le Parti</Link>
          <Link href={`${prefix}/le-parti/histoire`}>Notre histoire</Link>
          <Link href={`${prefix}/le-parti/direction`}>Présidence nationale</Link>
          <Link href={`${prefix}/ressources`}>Documents</Link>
        </div>
        <div>
          <h3>Nos engagements</h3>
          <Link href={`${prefix}/nos-actions/jeunesse`}>Jeunesse</Link>
          <Link href={`${prefix}/nos-actions/femmes`}>Femmes</Link>
          <Link href={`${prefix}/nos-actions/developpement`}>Développement</Link>
          <Link href={`${prefix}/structures`}>Structures</Link>
        </div>
        <div className="footer-contact">
          <h3>Passer à l&apos;action</h3>
          <p>Vos idées et vos compétences ont leur place dans la dynamique nationale.</p>
          <Link href={`${prefix}/rejoindre`} className="footer-action">Rejoindre l&apos;UNC <ArrowUpRight size={18}/></Link>
          <Link href={`${prefix}/contact`} className="footer-contact-link">Contacter l&apos;UNC <ArrowRight size={16}/></Link>
          <a href={siteUrl?.toString() ?? "https://unc.salemcapital.cd"} className="footer-site-url">unc.cd <ArrowUpRight size={15}/></a>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {new Date().getFullYear()} Union pour la Nation Congolaise</span>
          <div><Link href={`${prefix}/mentions-legales`}>Mentions légales</Link><Link href={`${prefix}/politique-de-confidentialite`}>Confidentialité</Link><Link href={`${prefix}/accessibilite`}>Accessibilité</Link></div>
        </div>
      </div>
    </footer>
  );
}
