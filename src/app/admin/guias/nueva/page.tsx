import { AdminHeader } from "@/components/admin/AdminHeader";
import { GuiaCmsEditor } from "@/components/admin/guias/GuiaCmsEditor";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Nueva Guía Técnica | Alcaldía de Bogotá",
  description:
    "Creación de una nueva guía o lineamiento técnico en el Gestor de Contenidos de la Alcaldía de Bogotá.",
};

export default function AdminNuevaGuiaPage() {
  return (
    <div className="flex min-h-screen flex-1 flex-col bg-[#F8F9FA]">
      <AdminHeader
        title="Nueva Guía Técnica"
        subtitle="Define los metadatos y organiza dinámicamente las secciones de texto y código."
      />

      <main className="mx-auto w-full max-w-5xl space-y-5 px-6 py-8 sm:px-8">
        <nav
          aria-label="Ruta de navegación administrativa"
          className="flex items-center gap-1.5 text-xs text-gray-600"
        >
          <Link href="/admin/dashboard?tab=resumen" className="hover:text-[#CC0E35]">
            Gestor de Contenidos
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/admin/guias" className="hover:text-[#CC0E35]">
            Guías y Documentación
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[#1E1E1E]">Nueva Guía</span>
        </nav>

        <GuiaCmsEditor initialGuia={null} />
      </main>
    </div>
  );
}
