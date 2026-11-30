export function OrganizationPage() {
  const levels = [
    ["01","Congrès national","Autorité suprême","Adopte les grandes orientations politiques et statutaires."],
    ["02","Président national","Présidence nationale","Incarne le parti et conduit la stratégie générale."],
    ["03","Conseil national","Délibération","Relaye les orientations et garantit la cohérence nationale."],
    ["04","Secrétariat général","Exécution","Coordonne les activités, organes et structures opérationnelles."],
    ["05","Comités spécialisés","Expertise","Accompagne les politiques économiques, sociales et territoriales."],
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
