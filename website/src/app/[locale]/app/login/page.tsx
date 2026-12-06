import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MyUncLoginPage } from "@/components/MyUncLoginPage";
import { isLocale, type Locale } from "@/i18n/config";

export const metadata: Metadata = {
  title: "MyUNC · Connexion",
  robots: { index: false, follow: false },
};

export default async function LocalizedLoginPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <MyUncLoginPage locale={locale as Locale}/>;
}
