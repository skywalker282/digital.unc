import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import { siteDescription, siteName, siteUrl } from "@/lib/site";
import { PageLoader } from "@/components/PageLoader";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

const socialImage = siteUrl
  ? new URL("/images/hero/home-hero.jpg", siteUrl).toString()
  : undefined;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: siteUrl } : {}),
  title: { default: "UNC — Union pour la Nation Congolaise", template: "%s | UNC" },
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  keywords: [
    "Union pour la Nation Congolaise",
    "UNC",
    "RDC",
    "République démocratique du Congo",
    "engagement citoyen",
    "développement national",
  ],
  icons: {
    icon: [{ url: "/images/brand/logo.png", type: "image/png" }],
    shortcut: "/images/brand/logo.png",
    apple: "/images/brand/logo.png",
  },
  openGraph: {
    type: "website",
    siteName,
    title: "UNC — Union pour la Nation Congolaise",
    description: siteDescription,
    locale: "fr_CD",
    ...(siteUrl ? { url: new URL("/fr", siteUrl).toString() } : {}),
    ...(socialImage ? { images: [{ url: socialImage, alt: siteName }] } : {}),
  },
  twitter: {
    card: socialImage ? "summary_large_image" : "summary",
    title: "UNC — Union pour la Nation Congolaise",
    description: siteDescription,
    ...(socialImage ? { images: [socialImage] } : {}),
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <PageLoader />
        {children}
      </body>
    </html>
  );
}
