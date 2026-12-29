import type { Metadata, Viewport } from "next";
import { Nunito_Sans } from "next/font/google";
import "./globals.css";

const nunito = Nunito_Sans({
  variable: "--font-nunito",
  subsets: ["latin"],
});

const title = "Aureo | Paga tus recibos sin hacer cola";
const description =
  "Mándanos tu recibo por WhatsApp y lo pagamos por ti. Luz, teléfono, cable, créditos y catálogos en El Salvador. En efectivo o por transferencia bancaria.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    siteName: "Aureo",
    locale: "es_SV",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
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
