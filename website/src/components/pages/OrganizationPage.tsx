import { getMessages } from "@/i18n/messages";
import type { Locale } from "@/i18n/config";

export function OrganizationPage({ locale = "fr" }: { locale?: Locale }) {
  const t = getMessages(locale);
  const levels = [
    ["01",t("org.congress"),t("org.supreme"),t("org.congressCopy")],
    ["02",t("org.president"),t("org.presidence"),t("org.presidentCopy")],
    ["03",t("org.council"),t("org.deliberation"),t("org.councilCopy")],
    ["04",t("org.secretariat"),t("org.execution"),t("org.secretariatCopy")],
    ["05",t("org.specialized"),t("org.expertise"),t("org.specializedCopy")],
  ];
  const territories = ["Inter-fédérations","Fédérations","Sous-fédérations","Sections","Cellules","Diaspora"];

  return (
    <main className="organization-experience">
      <section className="organization-intro">
        <div className="container organization-intro-grid">
          <div><span>L’organisation</span><h2>La présidence nationale relie les provinces aux citoyens.</h2></div>
          <p>Chaque niveau assure une responsabilité précise: définir les orientations, coordonner les structures, préparer les décisions et mettre en œuvre les activités approuvées.</p>
        </div>
      </section>
      <section className="organization-chart-section">
        <div className="container org-chart-rich">{levels.map(([number,name,role,text]) => (
          <article key={name}><b>{number}</b><div><span>{role}</span><h3>{name}</h3><p>{text}</p></div></article>
        ))}</div>
      </section>
      <section className="organization-territories">
        <div className="container">
          <div><span>Organisation territoriale</span><h2>Du siège national aux cellules.</h2></div>
          <div>{territories.map((item,index) => (
            <article key={item}><b>{String(index + 1).padStart(2,"0")}</b><h3>{item}</h3></article>
          ))}</div>
        </div>
      </section>
    </main>
  );
}
