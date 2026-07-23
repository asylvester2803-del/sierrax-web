import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { COMPANY } from "@/lib/constants";

const headingFont = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const bodyFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

// SEO base del sitio. Edita título y descripción aquí para cambiar lo que aparece
// en Google y al compartir el enlace en WhatsApp/redes sociales.
export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.siteUrl),
  title: {
    default: "SIERRAX | Importación y distribución de productos industriales en Perú",
    template: "%s | SIERRAX",
  },
  description:
    "SIERRAX importa y distribuye productos, herramientas, equipos y suministros industriales para minería, pesca, agro e industria en Perú. Solicita tu cotización.",
  keywords: [
    "productos industriales Perú",
    "distribuidor industrial Perú",
    "hojas de sierra bimetálicas",
    "suministros mineros",
    "suministros pesca",
    "suministros agroindustriales",
    "SIERRAX",
  ],
  authors: [{ name: "SIERRAX" }],
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: COMPANY.siteUrl,
    siteName: "SIERRAX",
    title: "SIERRAX | Soluciones para la industria",
    description:
      "Importamos y distribuimos productos industriales de alto rendimiento para minería, pesca, agro e industria en Perú.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SIERRAX | Soluciones para la industria",
    description:
      "Importamos y distribuimos productos industriales de alto rendimiento para minería, pesca, agro e industria en Perú.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-PE" className={`${headingFont.variable} ${bodyFont.variable}`}>
      {/* Nota: Hero y PageHero ya incluyen su propio espacio superior para
          compensar el header fijo, por eso <main> no lleva padding-top. */}
      <body className="flex min-h-screen flex-col bg-paper font-body text-ink antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
