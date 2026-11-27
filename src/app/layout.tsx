import type { Metadata, Viewport } from "next";
import { Montserrat, Work_Sans } from "next/font/google";
import "./globals.css";
import { FooterBogota } from "@/components/layout/FooterBogota";
import { HeaderBogota } from "@/components/layout/HeaderBogota";
import { SkipToContent } from "@/components/layout/SkipToContent";
import { ThemeAccessibilityProvider } from "@/components/providers/ThemeAccessibilityProvider";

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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#CC0E35" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0F17" },
  ],
};

// Script bloqueante mínimo para aplicar tema y ajustes de accesibilidad antes del primer pintado (sin FOUC)
const THEME_INIT_SCRIPT = `(function(){try{var raw=localStorage.getItem("bogota-stack-a11y-v1");var s=raw?JSON.parse(raw):{};var r=document.documentElement;var t=s.theme==="dark"||s.theme==="high-contrast"?s.theme:"light";r.classList.toggle("dark",t==="dark");r.classList.toggle("high-contrast",t==="high-contrast");r.classList.toggle("a11y-focus-links",Boolean(s.focusLinks));r.classList.toggle("a11y-reading-spacing",Boolean(s.readingSpacing));r.classList.toggle("a11y-reduce-motion",Boolean(s.reduceMotion));r.dataset.theme=t;if(s.fontScale===90||s.fontScale===115||s.fontScale===130){r.style.fontSize=s.fontScale+"%";}var m=document.querySelector('meta[name="color-scheme"]');if(m){m.content=t==="light"?"light":"dark";}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${workSans.variable} ${montserrat.variable}`}
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: Script mínimo síncrono para evitar FOUC de tema y accesibilidad */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
        />
      </head>
      <body className="flex min-h-screen w-full max-w-full flex-col overflow-x-hidden [overflow-x:clip] bg-[#F8F9FA] font-sans text-[#1E1E1E] antialiased selection:bg-[#1E1E1E] selection:text-white dark:bg-[#0B0F17] dark:text-gray-50 dark:selection:bg-[#F9FAFB] dark:selection:text-[#0B0F17]">
        <ThemeAccessibilityProvider>
          {/* Enlace accesible para saltar directo al contenido */}
          <SkipToContent />

          {/* Encabezado distrital institucional */}
          <HeaderBogota />

          {/* Contenedor principal accesible con id referenciado por el skip-link */}
          <main
            id="main-content"
            tabIndex={-1}
            className="min-w-0 max-w-full flex-1 overflow-x-hidden [overflow-x:clip] focus:outline-none"
          >
            {children}
          </main>

          {/* Pie de página distrital estándar */}
          <FooterBogota />
        </ThemeAccessibilityProvider>
      </body>
    </html>
  );
}
