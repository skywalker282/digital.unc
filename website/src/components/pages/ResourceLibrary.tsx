"use client";

import { useEffect, useRef, useState } from "react";
import { BookOpen, Download, FileText, X } from "lucide-react";
import type { Locale } from "@/i18n/config";
import {
  getInstitutionalCopy,
  getResourceDocumentCopy,
  type ResourceDocumentId,
} from "@/i18n/institutionalCopy";

type ResourceDocument = {
  id: ResourceDocumentId;
  title: string;
  category: string;
  description: string;
  fileUrl?: string;
};

const documentIds: ResourceDocumentId[] = [
  "statuts",
  "reglement-interieur",
  "declarations-politiques",
  "communiques",
  "decisions-president",
];

const documentFiles: Partial<Record<ResourceDocumentId, string>> = {
  statuts: "/documents/UNC-STATUTS%20MODIFIES%20EN%202023.pdf",
  "reglement-interieur": "/documents/ROI_UNC_231124_232049.pdf",
};

export function ResourceLibrary({ locale = "fr" }: { locale?: Locale }) {
  const localizedDocuments = documentIds.map((id) => ({
    id,
    title: getResourceDocumentCopy(locale, id, "title"),
    category: getResourceDocumentCopy(locale, id, "category"),
    description: getResourceDocumentCopy(locale, id, "description"),
    fileUrl: documentFiles[id],
  }));
  const copy = (key: Parameters<typeof getInstitutionalCopy>[1]) =>
    getInstitutionalCopy(locale, key);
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
          <span className="resource-library-eyebrow">{copy("resource.eyebrow")}</span>
          <h1>{copy("resource.title")}</h1>
          <p>{copy("resource.intro")}</p>
        </div>
        <div className="resource-library-seal" aria-hidden="true"><span>UNC</span><i>RDC</i></div>
      </header>

      <div className="resource-library-status">
        <FileText size={19}/>
        <p>{copy("resource.status")}</p>
      </div>

      <section className="resource-document-grid" aria-label={copy("resource.documents")}>
        {localizedDocuments.map((document, index) => (
          <article className="resource-document-card" key={document.id}>
            <div className="resource-cover" aria-label={copy("resource.preview").replace("{title}", document.title)}>
              <span className="resource-cover-brand">{copy("resource.brand")}</span>
              <div className="resource-cover-mark" aria-hidden="true">UNC</div>
              <span className="resource-cover-category">{document.category}</span>
              <h2>{document.title}</h2>
              <span className="resource-cover-note">{copy("resource.coverNote")}</span>
              <span className="resource-cover-index">{String(index + 1).padStart(2, "0")}</span>
            </div>
            <div className="resource-document-details">
              <p>{document.description}</p>
              <div className="resource-document-actions">
                <button type="button" onClick={() => setSelectedDocument(document)}>
                  <BookOpen size={16}/> {copy("resource.read")}
                </button>
                {document.fileUrl ? (
                  <a href={document.fileUrl} download>
                    <Download size={16}/> {copy("resource.download")}
                  </a>
                ) : (
                  <button type="button" disabled title={copy("resource.fileUnpublished")}>
                    <Download size={16}/> {copy("resource.pdfComing")}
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
              <div><span>{copy("resource.eyebrow")} · {selectedDocument.category}</span><h2 id="resource-reader-title">{selectedDocument.title}</h2></div>
              <button type="button" aria-label={copy("resource.closePreview")} onClick={() => setSelectedDocument(null)}><X size={20}/></button>
            </header>
            {selectedDocument.fileUrl ? (
              <iframe title={copy("resource.reader").replace("{title}", selectedDocument.title)} src={`${selectedDocument.fileUrl}#page=1&toolbar=0`}/>
            ) : (
              <div className="resource-reader-unavailable">
                <FileText size={34}/>
                <h3>{copy("resource.readerUnavailable")}</h3>
                <p>{copy("resource.readerCopy")}</p>
                <span>{copy("resource.demoNote")}</span>
              </div>
            )}
          </div>
        )}
      </dialog>
    </main>
  );
}
