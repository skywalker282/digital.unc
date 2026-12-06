"use client";

import { useEffect, useRef, useState } from "react";
import { BookOpen, Download, FileText, X } from "lucide-react";

type ResourceDocument = {
  id: string;
  title: string;
  category: string;
  description: string;
  fileUrl?: string;
};

const documents: ResourceDocument[] = [
  {
    id: "statuts",
    title: "Statuts",
    category: "Texte fondateur",
    description: "Le texte qui définit les principes, les objectifs et les règles de fonctionnement du parti.",
  },
  {
    id: "reglement-interieur",
    title: "Règlement intérieur",
    category: "Organisation interne",
    description: "Les dispositions relatives à l’organisation et au fonctionnement des instances.",
  },
  {
    id: "declarations-politiques",
    title: "Déclarations politiques",
    category: "Prises de position",
    description: "Les déclarations officielles de l’Union pour la Nation Congolaise.",
  },
  {
    id: "communiques",
    title: "Communiqués",
    category: "Information institutionnelle",
    description: "Les communications institutionnelles publiées par les instances du parti.",
  },
  {
    id: "decisions-president",
    title: "Décisions du Président national",
    category: "Décisions officielles",
    description: "Les décisions signées et validées par la présidence nationale.",
  },
];

export function ResourceLibrary() {
  const [selectedDocument, setSelectedDocument] = useState<ResourceDocument | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedDocument && !dialog.open) dialog.showModal();
    if (!selectedDocument && dialog.open) dialog.close();
  }, [selectedDocument]);

  return (
    <main className="resource-library container">
      <header className="resource-library-intro">
        <div>
          <span className="resource-library-eyebrow">Centre de documentation · UNC</span>
          <h1>Les textes qui<br/><em>nous rassemblent.</em></h1>
          <p>Consultez les documents de référence et les communications de l’Union pour la Nation Congolaise.</p>
        </div>
        <div className="resource-library-seal" aria-hidden="true"><span>UNC</span><i>RDC</i></div>
      </header>

      <div className="resource-library-status">
        <FileText size={19}/>
        <p>Les fichiers officiels seront ajoutés après validation. Aucun document de démonstration n’est présenté comme un texte officiel.</p>
      </div>

      <section className="resource-document-grid" aria-label="Documents officiels">
        {documents.map((document, index) => (
          <article className="resource-document-card" key={document.id}>
            <div className="resource-cover" aria-label={`Aperçu de couverture pour ${document.title}`}>
              <span className="resource-cover-brand">Union pour la Nation Congolaise</span>
              <div className="resource-cover-mark" aria-hidden="true">UNC</div>
              <span className="resource-cover-category">{document.category}</span>
              <h2>{document.title}</h2>
              <span className="resource-cover-note">Maquette · première page à intégrer</span>
              <span className="resource-cover-index">{String(index + 1).padStart(2, "0")}</span>
            </div>
            <div className="resource-document-details">
              <p>{document.description}</p>
              <div className="resource-document-actions">
                <button type="button" onClick={() => setSelectedDocument(document)}>
                  <BookOpen size={16}/> Lire
                </button>
                {document.fileUrl ? (
                  <a href={document.fileUrl} download>
                    <Download size={16}/> Télécharger
                  </a>
                ) : (
                  <button type="button" disabled title="Le fichier officiel n’a pas encore été publié.">
                    <Download size={16}/> PDF à venir
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}
      </section>

      <dialog
        className="resource-reader-dialog"
        ref={dialogRef}
        aria-labelledby="resource-reader-title"
        onClose={() => setSelectedDocument(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setSelectedDocument(null);
        }}
      >
        {selectedDocument && (
          <div className="resource-reader">
            <header>
              <div><span>Centre de documentation · {selectedDocument.category}</span><h2 id="resource-reader-title">{selectedDocument.title}</h2></div>
              <button type="button" aria-label="Fermer l’aperçu" onClick={() => setSelectedDocument(null)}><X size={20}/></button>
            </header>
            {selectedDocument.fileUrl ? (
              <iframe title={`Lecture : ${selectedDocument.title}`} src={`${selectedDocument.fileUrl}#page=1&toolbar=0`}/>
            ) : (
              <div className="resource-reader-unavailable">
                <FileText size={34}/>
                <h3>Document officiel non disponible</h3>
                <p>La lecture et l’aperçu de la première page seront activés dès que le fichier validé aura été fourni.</p>
                <span>Cette maquette ne reproduit aucun contenu officiel.</span>
              </div>
            )}
          </div>
        )}
      </dialog>
    </main>
  );
}
