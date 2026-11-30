"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { localeNames, locales, type Locale } from "@/i18n/config";

export function SiteHeader({ locale = "fr" }: { locale?: Locale }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [partyOpen, setPartyOpen] = useState(false);
  const partyMenuRef = useRef<HTMLDivElement>(null);
  const prefix = `/${locale}`;
  const partyLinks = [
    ["Historique", "/le-parti/histoire"],
    ["Nos actions", "/nos-actions/developpement"],
    ["Nos valeurs", "/le-parti/vision"],
  ];
  const nav = [
    ["Accueil", ""],
    ["Actualités", "/actualites"],
    ["Structures", "/structures"],
    ["Médias", "/medias"],
    ["Contact", "/contact"],
  ];

  useEffect(() => {
    const closeMenus = (event: MouseEvent) => {
      if (!partyMenuRef.current?.contains(event.target as Node)) setPartyOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPartyOpen(false);
    };
    document.addEventListener("mousedown", closeMenus);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeMenus);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="container utility-inner">
          <span>Union pour la Nation Congolaise</span>
          <div className="language-wrap">
            <button className="language-button" onClick={() => setLanguageOpen(!languageOpen)} aria-expanded={languageOpen}>
              {locale.toUpperCase()} <ChevronDown size={13}/>
            </button>
            {languageOpen && (
              <div className="language-menu">
                {locales.map((item) => (
                  <Link key={item} href={`/${item}`} onClick={() => setLanguageOpen(false)}>
                    <b>{item.toUpperCase()}</b> {localeNames[item]}
                  </Link>
                ))}
              </div>
            )}
          </div>
          <Link href={`${prefix}/recherche`} className="header-search" aria-label="Rechercher"><Search size={16}/></Link>
        </div>
      </div>
      <div className="container main-nav">
        <Link href={prefix || "/"} className="brand" aria-label="Accueil UNC">
          <Image src="/images/brand/logo.png" alt="Logo officiel de l'UNC" width={227} height={222} priority />
        </Link>
        <nav className="desktop-nav" aria-label="Navigation principale">
          <div className="party-menu" ref={partyMenuRef}>
            <button
              className="party-menu-trigger"
              onClick={() => setPartyOpen(!partyOpen)}
              onBlur={(event) => {
                if (!event.currentTarget.parentElement?.contains(event.relatedTarget as Node)) {
                  setPartyOpen(false);
                }
              }}
              aria-expanded={partyOpen}
              aria-haspopup="true"
            >
              Le Parti <ChevronDown size={13}/>
            </button>
            {partyOpen && (
              <div className="party-dropdown">
                {partyLinks.map(([label, href]) => (
                  <Link key={label} href={`${prefix}${href}`} onClick={() => setPartyOpen(false)}>
                    {label}
                  </Link>
                ))}
              </div>
            )}
          </div>
          {nav.map(([label, href]) => (
            <Link
              key={label}
              href={`${prefix}${href}`}
              aria-current={pathname === `${prefix}${href}` ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link href={`${prefix}/rejoindre`} className="join-button">Rejoindre l&apos;UNC</Link>
        <button className="menu-button" onClick={() => setOpen(true)} aria-label="Ouvrir le menu"><Menu/></button>
      </div>
      {open && (
        <div className="mobile-menu">
          <div className="mobile-menu-head">
            <span>MENU</span>
            <button onClick={() => setOpen(false)} aria-label="Fermer le menu"><X/></button>
          </div>
          <nav>
            <details className="mobile-party">
              <summary>Le Parti <ChevronDown size={18}/></summary>
              <div>
                {partyLinks.map(([label, href]) => (
                  <Link key={label} href={`${prefix}${href}`} onClick={() => setOpen(false)}>{label}</Link>
                ))}
              </div>
            </details>
            {nav.map(([label, href]) => (
              <Link key={label} href={`${prefix}${href}`} onClick={() => setOpen(false)}>{label}</Link>
            ))}
            <Link href={`${prefix}/rejoindre`} className="join-button" onClick={() => setOpen(false)}>Rejoindre l&apos;UNC</Link>
          </nav>
          <div className="mobile-languages">
            {locales.map((item) => <Link key={item} href={`/${item}`}>{item.toUpperCase()}</Link>)}
          </div>
        </div>
      )}
    </header>
  );
}
