import { AdminSidebar } from "@/components/admin/AdminSidebar";
import type { Metadata } from "next";
import type React from "react";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Gestor de Contenidos | Alcaldía de Bogotá",
  description:
    "Módulo de administración de Guías, Componentes del Kit UI Bogotá y Especificaciones de APIs de la Alcaldía de Bogotá.",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#F8F9FA] font-sans text-[#1E1E1E] dark:bg-[#0B0F17] dark:text-gray-50">
      <Suspense
        fallback={
          <aside className="hidden w-64 shrink-0 border-r border-[#E5E7EB] bg-white lg:block dark:border-gray-800 dark:bg-[#111827]" />
        }
      >
        <AdminSidebar />
      </Suspense>

      <div className="flex min-w-0 flex-1 flex-col">{children}</div>
    </div>
  );
}
