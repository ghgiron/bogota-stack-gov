import type { Metadata } from "next";
import type React from "react";

export const metadata: Metadata = {
  title: {
    template: "%s | Kit UI Bogotá — Alcaldía de Bogotá",
    default: "Kit UI Bogotá | Sistema de Diseño de la Alcaldía de Bogotá",
  },
  description:
    "Sistema de diseño y componentes oficiales de la Alcaldía de Bogotá para servicios digitales accesibles orientados a la ciudadanía.",
};

export default function KitUiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex min-h-screen w-full flex-col bg-white dark:bg-[#0B0F17]">{children}</div>;
}
