import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

// Cambia NEXT_PUBLIC_SITE_URL a la URL final cuando el sitio esté desplegado.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://binomio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Binomio — La confluencia perfecta de dos esencias",
  description:
    "Perfumes árabes y de diseñador: Xerjoff, Dior, Lattafa, Al Haramain y más. Escríbenos por WhatsApp.",
  openGraph: {
    title: "Binomio — Perfumes",
    description: "La confluencia perfecta de dos esencias. Pide el tuyo por WhatsApp.",
    type: "website",
    images: [
      {
        url: "/__l5e/assets-v1/2bceeb5e-2903-49bd-8c8b-60ee185721ae/soprano.jpg",
        width: 960,
        height: 1280,
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${cormorant.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
