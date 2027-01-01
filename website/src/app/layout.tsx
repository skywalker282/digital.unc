import type { Metadata, Viewport } from "next";
import { Manrope, Inter } from "next/font/google";
import { siteDescription, siteName, siteUrl } from "@/lib/site";
import { PageLoader } from "@/components/PageLoader";
import { PwaInstallPrompt } from "@/components/PwaInstallPrompt";
import "./globals.css";

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const viewport: Viewport = {
  themeColor: "#c71932",
};

const socialImage = siteUrl
  ? new URL("/images/hero/home-hero.jpg", siteUrl).toString()
  : undefined;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: siteUrl } : {}),
  title: { default: "UNC — Union pour la Nation Congolaise", template: "%s | UNC" },
  description: siteDescription,
  applicationName: "MyUNC",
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
    icon: [
      { url: "/icons/myunc-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icons/myunc-512.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/icons/myunc-192.png",
    apple: [{ url: "/icons/myunc-180.png", type: "image/png", sizes: "180x180" }],
  },
  appleWebApp: {
    capable: true,
    title: "MyUNC",
    statusBarStyle: "black-translucent",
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
        <PwaInstallPrompt />
        {children}
      </body>
    </html>
  );
}
