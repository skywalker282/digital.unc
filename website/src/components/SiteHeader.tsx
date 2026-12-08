"use client";

import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { localeNames, locales, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

type NavigationGroup =
  | { id: string; label: string; links: Array<{ label: string; href: string }> }
  | { label: string; href: string };

export function SiteHeader({ locale = "fr" }: { locale?: Locale }) {
  const t = getMessages(locale);
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const prefix = `/${locale}`;
  const currentPagePath = pathname === prefix
    ? ""
    : pathname.startsWith(`${prefix}/`)
      ? pathname.slice(prefix.length)
      : pathname;
  const localeHref = (nextLocale: Locale) => `/${nextLocale}${currentPagePath}`;
  const navGroups: NavigationGroup[] = [
    {
      id: "about",
      label: t("header.about"),
      links: [
        { label: t("header.history"), href: `${prefix}/le-parti/histoire` },
        { label: t("header.president"), href: `${prefix}/le-parti/direction` },
        { label: t("header.secretary"), href: `${prefix}/le-parti/secretariat-general` },
      ],
    },
    { label: t("header.organs"), href: `${prefix}/le-parti/organisation` },
    { label: t("header.elected"), href: `${prefix}/nos-elus` },
    { label: t("header.specializedBranches"), href: `${prefix}/branches-specialisees` },
    {
      id: "interfederations",
      label: t("header.interfederations"),
      links: [
        { label: t("header.diaspora"), href: `${prefix}/interfederations/diaspora` },
        { label: t("header.drc"), href: `${prefix}/interfederations/rdc` },
      ],
    },
    { label: t("header.documentation"), href: `${prefix}/ressources` },
    { label: t("header.news"), href: `${prefix}/actualites` },
  ];
  const actionLinks = [
    { label: t("header.give"), href: `${prefix}/donner`, className: "header-action header-action-give" },
    { label: t("header.membership"), href: `${prefix}/rejoindre`, className: "header-action header-action-membership" },
    { label: "MyUNC", href: `${prefix}/app/login`, className: "header-action header-action-myunc" },
  ];

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    const closeMenus = (event: MouseEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpenDropdown(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenDropdown(null);
    };
    document.addEventListener("mousedown", closeMenus);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeMenus);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  const handleLocaleChange = (event: ReactMouseEvent<HTMLAnchorElement>, nextLocale: Locale) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    setLanguageOpen(false);
    setOpen(false);
    router.push(`${localeHref(nextLocale)}${window.location.search}${window.location.hash}`);
  };

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="utility-bar">
        <div className="container utility-inner">
          <div className="language-wrap">
            <button className="language-button" onClick={() => setLanguageOpen(!languageOpen)} aria-expanded={languageOpen}>
              {locale.toUpperCase()} <ChevronDown size={13}/>
            </button>
            {languageOpen && (
              <div className="language-menu">
                {locales.map((item) => (
                  <Link key={item} href={localeHref(item)} onClick={(event) => handleLocaleChange(event, item)}>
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
        <nav className="desktop-nav" aria-label={t("common.primaryNavigation")} ref={navRef}>
          {navGroups.map((item) => "links" in item ? (
            <div className="nav-dropdown" key={item.id}>
              <button
                className="nav-dropdown-trigger"
                onClick={() => setOpenDropdown(openDropdown === item.id ? null : item.id)}
                onBlur={(event) => {
                  if (!event.currentTarget.parentElement?.contains(event.relatedTarget as Node)) {
                    setOpenDropdown(null);
                  }
                }}
                aria-expanded={openDropdown === item.id}
                aria-haspopup="true"
              >
                {item.label} <ChevronDown size={13}/>
              </button>
              {openDropdown === item.id && (
                <div className="nav-dropdown-menu">
                  {item.links.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={() => setOpenDropdown(null)}
                      aria-current={pathname === link.href.split("#")[0] ? "page" : undefined}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setOpenDropdown(null)}
              aria-current={pathname === item.href.split("#")[0] ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          {actionLinks.map(({ label, href, className }) => (
            <Link key={label} href={href} className={className}>{label}</Link>
          ))}
        </div>
        <button className="menu-button" onClick={() => setOpen(true)} aria-label={t("common.openMenu")}><Menu/></button>
      </div>
      {open && (
        <div className="mobile-menu">
          <div className="mobile-menu-head">
            <span>{t("common.menu")}</span>
            <button onClick={() => setOpen(false)} aria-label={t("common.closeMenu")}><X/></button>
          </div>
          <nav>
            {navGroups.map((item) => "links" in item ? (
              <details className="mobile-nav-group" key={item.id}>
                <summary>{item.label} <ChevronDown size={18}/></summary>
                <div>
                  {item.links.map((link) => (
                    <Link key={link.label} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>
                  ))}
                </div>
              </details>
            ) : (
              <Link key={item.label} href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>
            ))}
            {actionLinks.map(({ label, href, className }) => (
              <Link key={label} href={href} className={className} onClick={() => setOpen(false)}>{label}</Link>
            ))}
          </nav>
          <div className="mobile-languages">
            {locales.map((item) => (
              <Link key={item} href={localeHref(item)} onClick={(event) => handleLocaleChange(event, item)}>
                {item.toUpperCase()}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
