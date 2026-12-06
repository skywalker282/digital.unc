"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import { getMessages } from "@/i18n/messages";
import type { Locale } from "@/i18n/config";
import { strapiApiUrl } from "@/lib/site";
import styles from "./MyUncLoginPage.module.css";

function isAuthResponse(
  value: unknown,
): value is { user: { id: number } } {
  if (typeof value !== "object" || value === null) return false;
  const response = value as Record<string, unknown>;
  if (typeof response.user !== "object" || response.user === null) return false;
  return typeof (response.user as Record<string, unknown>).id === "number";
}

export function MyUncLoginPage({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const identifier = String(formData.get("identifier") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    try {
      const response = await fetch(`${strapiApiUrl}/api/auth/local`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ identifier, password }),
      });

      let payload: unknown;
      try {
        payload = await response.json();
      } catch {
        setError(t("myunc.unexpectedResponse"));
        return;
      }

      if (!response.ok) {
        setError(
          response.status === 400 || response.status === 401
            ? t("myunc.invalidCredentials")
            : t("myunc.serviceError"),
        );
        return;
      }

      if (!isAuthResponse(payload)) {
        setError(t("myunc.unexpectedResponse"));
        return;
      }

      window.location.assign("/app/dashboard");
    } catch {
      setError(t("myunc.networkError"));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className={styles.page}>
      <div className={styles.layout}>
        <section className={styles.welcome} aria-label={t("home.kicker")}>
          <Image
            src="/images/hero/home-hero.jpg"
            alt=""
            fill
            priority
            sizes="(max-width: 760px) 100vw, 50vw"
            className={styles.welcomeImage}
          />
          <div className={styles.welcomeOverlay} />
          <div className={styles.welcomeBrand}>
            <Image
              src="/images/brand/logo.png"
              alt={t("common.uncOfficialLogo")}
              width={48}
              height={48}
            />
            <span>{t("myunc.kicker")}</span>
          </div>
          <div className={styles.welcomeCopy}>
            <span className={styles.welcomeKicker}>
              <span />
              {t("home.kicker")}
            </span>
            <h2>{t("home.heroTitle")}</h2>
            <p>{t("home.heroCopy")}</p>
          </div>
          <p className={styles.welcomeMotto}>{t("header.motto")}</p>
        </section>

        <section className={styles.formPanel} aria-labelledby="myunc-login-form-title">
          <div className={styles.cardHeading}>
            <span className={styles.lock}>
              <LockKeyhole size={18} aria-hidden="true" />
            </span>
            <p>{t("myunc.kicker")}</p>
            <h1 id="myunc-login-form-title">{t("myunc.cardTitle")}</h1>
            <span className={styles.cardCopy}>{t("myunc.cardDescription")}</span>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            <label htmlFor="myunc-identifier">
              {t("myunc.identifier")}
              <span className={styles.inputWrap}>
                <Mail size={18} aria-hidden="true" />
                <input
                  autoComplete="username"
                  id="myunc-identifier"
                  name="identifier"
                  type="text"
                  required
                  disabled={isSubmitting}
                />
              </span>
            </label>
            <label htmlFor="myunc-password">
              {t("myunc.password")}
              <span className={styles.inputWrap}>
                <LockKeyhole size={18} aria-hidden="true" />
                <input
                  autoComplete="current-password"
                  id="myunc-password"
                  name="password"
                  type="password"
                  required
                  disabled={isSubmitting}
                />
              </span>
            </label>
            {error && <p className={styles.error} role="alert">{error}</p>}
            <button type="submit" className={styles.submit} disabled={isSubmitting}>
              {isSubmitting ? t("myunc.submitting") : t("myunc.submit")}
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </form>

          <p className={styles.join}>
            {t("myunc.noAccount")}{" "}
            <Link href={`/${locale}/rejoindre`}>{t("myunc.join")}</Link>
          </p>
          <Link className={styles.home} href={`/${locale}`}>
            {t("myunc.returnHome")}
          </Link>
          <p className={styles.security}>
            <ShieldCheck size={16} aria-hidden="true" />
            {t("myunc.securityNote")}
          </p>
        </section>
      </div>
    </main>
  );
}
