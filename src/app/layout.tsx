import type { Metadata, Viewport } from "next";
import { Montserrat, Work_Sans } from "next/font/google";
import "./globals.css";
import { FooterBogota } from "@/components/layout/FooterBogota";
import { HeaderBogota } from "@/components/layout/HeaderBogota";
import { SkipToContent } from "@/components/layout/SkipToContent";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "sans-serif"],
});

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-work-sans",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "sans-serif"],
});

export const metadata: Metadata = {
  title: "Bogotá Stack | Estándar Digital de la Alcaldía de Bogotá",
  description:
    "Plataforma de la Alcaldía de Bogotá para Guías de Vinculación, Soluciones Compartidas, Kit UI y arquitectura de servicios digitales para la ciudadanía.",
  keywords: [
    "Bogotá Stack",
    "Alcaldía de Bogotá",
    "B2G",
    "Kit UI",
    "Gobierno Digital",
    "Soluciones Compartidas",
  ],
  authors: [{ name: "Alcaldía de Bogotá" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#CC0E35",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${workSans.variable} ${montserrat.variable}`}>
      <body className={`${workSans.variable} ${montserrat.variable} font-sans bg-[#F8F9FA] text-[#1E1E1E] antialiased min-h-screen flex flex-col selection:bg-[#1E1E1E] selection:text-white`}>
        {/* Material Symbols Outlined font stylesheet (hoisted by React to document head) */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
          precedence="default"
        />

        {/* Enlace accesible para saltar directo al contenido */}
        <SkipToContent />

        {/* Encabezado distrital institucional */}
        <HeaderBogota />

        {/* Contenedor principal accesible con id referenciado por el skip-link */}
        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>

        {/* Pie de página distrital estándar */}
        <FooterBogota />
      </body>
    </html>
  );
}
