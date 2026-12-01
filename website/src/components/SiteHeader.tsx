"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { localeNames, locales, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

export function SiteHeader({ locale = "fr" }: { locale?: Locale }) {
  const t = getMessages(locale);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [partyOpen, setPartyOpen] = useState(false);
  const partyMenuRef = useRef<HTMLDivElement>(null);
  const prefix = `/${locale}`;
  const partyLinks = [
    [t("header.history"), "/le-parti/histoire"],
    [t("header.actions"), "/nos-actions/developpement"],
    [t("header.values"), "/le-parti/vision"],
  ];
  const nav = [
    [t("common.home"), ""],
    [t("header.news"), "/actualites"],
    [t("header.structures"), "/structures"],
    [t("header.media"), "/medias"],
    [t("header.contact"), "/contact"],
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
          <span>{t("home.kicker")}</span>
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
          <Link href={`${prefix}/recherche`} className="header-search" aria-label={t("common.search")}><Search size={16}/></Link>
        </div>
      </div>
      <div className="container main-nav">
        <Link href={prefix || "/"} className="brand" aria-label={`${t("common.home")} UNC`}>
          <Image src="/images/brand/logo.png" alt={t("common.uncOfficialLogo")} width={227} height={222} priority />
        </Link>
        <nav className="desktop-nav" aria-label={t("common.primaryNavigation")}>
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
              {t("common.party")} <ChevronDown size={13}/>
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
        <Link href={`${prefix}/rejoindre`} className="join-button">{t("common.join")}</Link>
        <button className="menu-button" onClick={() => setOpen(true)} aria-label={t("common.openMenu")}><Menu/></button>
      </div>
      {open && (
        <div className="mobile-menu">
          <div className="mobile-menu-head">
            <span>{t("common.menu")}</span>
            <button onClick={() => setOpen(false)} aria-label={t("common.closeMenu")}><X/></button>
          </div>
          <nav>
            <details className="mobile-party">
              <summary>{t("common.party")} <ChevronDown size={18}/></summary>
              <div>
                {partyLinks.map(([label, href]) => (
                  <Link key={label} href={`${prefix}${href}`} onClick={() => setOpen(false)}>{label}</Link>
                ))}
              </div>
            </details>
            {nav.map(([label, href]) => (
              <Link key={label} href={`${prefix}${href}`} onClick={() => setOpen(false)}>{label}</Link>
            ))}
            <Link href={`${prefix}/rejoindre`} className="join-button" onClick={() => setOpen(false)}>{t("common.join")}</Link>
          </nav>
          <div className="mobile-languages">
            {locales.map((item) => <Link key={item} href={`/${item}`}>{item.toUpperCase()}</Link>)}
          </div>
        </div>
      )}
    </header>
  );
}
