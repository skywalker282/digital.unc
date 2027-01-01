"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./PageLoader.module.css";

export function PageLoader() {
  const [exiting, setExiting] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const exitTimer = window.setTimeout(
      () => setExiting(true),
      reducedMotion ? 500 : 1800,
    );
    const removeTimer = window.setTimeout(
      () => setVisible(false),
      reducedMotion ? 650 : 3000,
    );

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`${styles.loader}${exiting ? ` ${styles.exiting}` : ""}`}
      role="status"
      aria-label="Chargement de MyUNC"
    >
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.rings} aria-hidden="true">
        <span />
        <span />
      </div>
      <div className={styles.content}>
        <Image
          className={styles.logo}
          src="/images/brand/logowhite.png"
          alt="Union pour la Nation Congolaise"
          width={227}
          height={222}
          priority
        />
        <span className={styles.appName}>MyUNC</span>
        <a className={styles.website} href="https://www.unc.cd" target="_blank" rel="noreferrer">
          www.unc.cd
        </a>
      </div>
      <div className={styles.socials} aria-label="Réseaux sociaux de l’UNC">
        <a
          href="https://www.instagram.com/unc_compte_officiel"
          aria-label="Instagram de l’UNC"
          target="_blank"
          rel="noreferrer"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="18" cy="6" r="1" fill="currentColor" />
          </svg>
        </a>
        <a
          href="https://x.com/uncrdc"
          aria-label="X de l’UNC"
          target="_blank"
          rel="noreferrer"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M18.9 3H22l-7.2 8.2L23 21h-6.2l-4.9-6.1L6.4 21H3.2l7.7-8.7L2.7 3h6.4l4.4 5.8L18.9 3Zm-1.1 16h1.7L8.1 4.9H6.3L17.8 19Z" fill="currentColor" />
          </svg>
        </a>
        <a
          href="https://www.tiktok.com/@unc_rdcofficiel"
          aria-label="TikTok de l’UNC"
          target="_blank"
          rel="noreferrer"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19.6 7.2a6.8 6.8 0 0 1-4.1-1.4v8.1a6.1 6.1 0 1 1-5.3-6.1v3.2a2.9 2.9 0 1 0 2.1 2.8V2h3.2c.2 2.3 1.7 4.1 4.1 4.5v3.2Z" fill="currentColor" />
          </svg>
        </a>
        <a
          href="https://www.facebook.com/UNC.rdc/"
          aria-label="Facebook de l’UNC"
          target="_blank"
          rel="noreferrer"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M14 8h3V4.5c-.5-.1-2-.2-3.2-.2C10.5 4.3 9 6.2 9 9.2V12H5.5v4H9v7h4v-7h3.3l.5-4H13V9.7c0-1.1.3-1.7 1-1.7Z" fill="currentColor" />
          </svg>
        </a>
        <a
          href="https://www.youtube.com/results?search_query=Union+pour+la+Nation+Congolaise"
          aria-label="YouTube de l’UNC"
          target="_blank"
          rel="noreferrer"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M23 12s0-3.3-.4-4.8a3 3 0 0 0-2.1-2.1C18.9 4.7 12 4.7 12 4.7s-6.9 0-8.5.4a3 3 0 0 0-2.1 2.1C1 8.7 1 12 1 12s0 3.3.4 4.8a3 3 0 0 0 2.1 2.1c1.6.4 8.5.4 8.5.4s6.9 0 8.5-.4a3 3 0 0 0 2.1-2.1C23 15.3 23 12 23 12ZM9.8 15.6V8.4l6 3.6-6 3.6Z" fill="currentColor" />
          </svg>
        </a>
      </div>
    </div>
  );
}
