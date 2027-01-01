"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./PwaInstallPrompt.module.css";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

const DISMISSAL_KEY = "myunc-install-dismissed-until";
const DISMISSAL_PERIOD = 30 * 24 * 60 * 60 * 1000;
const PROMPT_DELAY = 9000;

function isStandalone(): boolean {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function isIosDevice(): boolean {
  return (
    /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  );
}

function isInstallPromptDismissed(): boolean {
  try {
    const dismissedUntil = Number(window.localStorage.getItem(DISMISSAL_KEY));
    return Number.isFinite(dismissedUntil) && dismissedUntil > Date.now();
  } catch (error) {
    console.warn("MyUNC could not read the install prompt preference.", error);
    return false;
  }
}

function rememberInstallPromptDismissal(): void {
  try {
    window.localStorage.setItem(
      DISMISSAL_KEY,
      String(Date.now() + DISMISSAL_PERIOD),
    );
  } catch (error) {
    console.warn("MyUNC could not save the install prompt preference.", error);
  }
}

export function PwaInstallPrompt() {
  const deferredPrompt = useRef<BeforeInstallPromptEvent | null>(null);
  const delayElapsed = useRef(false);
  const [visible, setVisible] = useState(false);
  const [iosInstall] = useState(
    () => typeof navigator !== "undefined" && isIosDevice(),
  );
  const [installing, setInstalling] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js", { scope: "/" })
        .catch((error: unknown) => {
          console.error("MyUNC service worker registration failed.", error);
        });
    }

    if (isStandalone() || isInstallPromptDismissed()) return;

    const delay = window.setTimeout(() => {
      delayElapsed.current = true;
      if (iosInstall || deferredPrompt.current) setVisible(true);
    }, PROMPT_DELAY);

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      deferredPrompt.current = event as BeforeInstallPromptEvent;
      if (delayElapsed.current) setVisible(true);
    };

    const handleAppInstalled = () => {
      deferredPrompt.current = null;
      setVisible(false);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.clearTimeout(delay);
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt,
      );
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, [iosInstall]);

  const dismiss = () => {
    rememberInstallPromptDismissal();
    setVisible(false);
  };

  const install = async () => {
    const prompt = deferredPrompt.current;
    if (!prompt) return;

    setInstalling(true);
    try {
      await prompt.prompt();
      await prompt.userChoice;
      deferredPrompt.current = null;
      setVisible(false);
    } catch (error) {
      console.error("MyUNC could not open the installation prompt.", error);
    } finally {
      setInstalling(false);
    }
  };

  if (!visible) return null;

  return (
    <aside
      className={styles.prompt}
      aria-labelledby="myunc-install-title"
      aria-live="polite"
    >
      <button
        className={styles.close}
        type="button"
        onClick={dismiss}
        aria-label="Fermer la proposition d’installation"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m6 6 12 12M18 6 6 18" />
        </svg>
      </button>
      <Image
        className={styles.icon}
        src="/icons/myunc-192.png"
        width="56"
        height="56"
        alt=""
      />
      <div className={styles.copy}>
        <span className={styles.eyebrow}>MYUNC · TOUJOURS À PORTÉE DE MAIN</span>
        <h2 id="myunc-install-title">
          {iosInstall ? "Ajoutez MyUNC à votre écran d’accueil" : "Emportez MyUNC partout"}
        </h2>
        <p>
          {iosInstall
            ? "Dans Safari, touchez Partager, puis « Sur l’écran d’accueil »."
            : "Retrouvez l’actualité et les actions de l’UNC comme une vraie application."}
        </p>
      </div>
      {!iosInstall && (
        <button
          className={styles.install}
          type="button"
          onClick={install}
          disabled={installing}
        >
          {installing ? "Ouverture…" : "Installer"}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 17v3h14v-3" />
          </svg>
        </button>
      )}
    </aside>
  );
}
