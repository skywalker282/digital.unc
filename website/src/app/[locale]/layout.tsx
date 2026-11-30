import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export function generateStaticParams() {
  return ["fr", "en", "ln", "sw", "kg", "lu"].map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <>
      <SiteHeader locale={locale as Locale}/>
      {children}
      <SiteFooter locale={locale as Locale}/>
    </>
  );
}
