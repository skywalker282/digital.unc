import Link from "next/link";
import { pageDescriptions, pageTitles } from "@/data/navigation";

export function PageHero({ slug, prefix }: { slug: string[]; prefix: string }) {
  const title = pageTitles[slug.at(-1) ?? ""] ?? "Page institutionnelle";
  const description =
    pageDescriptions[slug.join("/")] ??
    "Unis par le travail. Déterminés par l’avenir.";

  return (
    <section className="page-hero" data-section={slug[0]}>
      <div className="page-hero-geometry" aria-hidden="true">
        <div className="page-hero-grid"/>
        <div className="page-hero-disc"/>
        <div className="page-hero-mark">UNC</div>
        <div className="page-hero-slash"/>
      </div>
      <div className="container page-hero-content">
        <nav className="breadcrumbs" aria-label="Fil d’Ariane">
          <Link href={prefix}>Accueil</Link>
          {slug.map((part, index) => (
            <span key={`${part}-${index}`} aria-current={index === slug.length - 1 ? "page" : undefined}>
              <i aria-hidden="true">/</i>
              {pageTitles[part] ?? part}
            </span>
          ))}
        </nav>
        <p className="page-hero-kicker"><span/> Fiers de notre nation · déterminés par le progrès</p>
        <h1>{title}</h1>
        <p className="page-hero-description">{description}</p>
        <div className="page-hero-signature">
          <span>Compétence</span><i>·</i><span>Solidarité</span><i>·</i><span>Travail</span>
        </div>
      </div>
    </section>
  );
}
