import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export default function NotFound() {
  return (
    <>
      <SiteHeader locale="fr"/>
      <main className="not-found">
        <div className="not-found-grid" aria-hidden="true">
          <span/><span/><span/><span/><span/>
        </div>
        <div className="not-found-red"/>
        <div className="container not-found-inner">
          <div className="not-found-code" aria-label="Erreur 404">
            <span>4</span>
            <span className="not-found-wheel"><Image src="/images/brand/logo.png" alt="" width={105} height={105}/></span>
            <span>4</span>
          </div>
          <div className="not-found-copy">
            <div className="not-found-kicker"><span/> Page introuvable</div>
            <h1>Cette page ne fait pas<br/>encore partie du parcours.</h1>
            <p>Le lien est peut-être ancien, ou la page a été déplacée. Retrouvez les informations essentielles de l&apos;UNC depuis notre accueil.</p>
            <div className="not-found-actions">
              <Link href="/fr" className="button button-primary">
                <ArrowLeft size={18}/> Retour à l&apos;accueil
              </Link>
              <Link href="/fr/recherche" className="not-found-search">
                <Search size={17}/> Rechercher sur le site <ArrowRight size={16}/>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter locale="fr"/>
    </>
  );
}
