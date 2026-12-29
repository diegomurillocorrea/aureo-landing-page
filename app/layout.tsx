import type { Metadata, Viewport } from "next";
import { Nunito_Sans } from "next/font/google";
import { seo, siteUrl } from "@/lib/site";
import "./globals.css";

const nunito = Nunito_Sans({
  variable: "--font-nunito",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: seo.title,
  description: seo.description,
  applicationName: "Aureo",
  category: "finance",
  alternates: { canonical: "/" },
  openGraph: {
    title: seo.shareTitle,
    description: seo.shareDescription,
    url: "/",
    siteName: "Aureo",
    locale: "es_SV",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: seo.shareTitle,
    description: seo.shareDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large", "max-snippet": -1 },
  },
  appleWebApp: { title: "Aureo", capable: true },
};

export const viewport: Viewport = {
  themeColor: "#163a4a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-SV"
      data-scroll-behavior="smooth"
      className={`${nunito.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
