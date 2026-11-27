import { AdminHeader } from "@/components/admin/AdminHeader";
import { GuiasCmsTable } from "@/components/admin/guias/GuiasCmsTable";
import { listarGuias } from "@/lib/actions/cms";
import type { Metadata } from "next";
import Link from "next/link";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Guías y Documentación | Alcaldía de Bogotá",
  description:
    "Administración y publicación en tiempo real de Guías y Documentación Técnica de la Alcaldía de Bogotá.",
};

export default async function AdminGuiasPage() {
  const guias = await listarGuias();

  return (
    <div className="flex min-h-screen flex-1 flex-col bg-[#F8F9FA] dark:bg-[#0B0F17]">
      <AdminHeader
        title="Guías y Documentación"
        subtitle="Administración editorial, control de estado y secciones estructuradas del catálogo técnico."
        actionLabel="Nueva Guía"
        actionHref="/admin/guias/nueva"
      />

      <main className="mx-auto w-full max-w-6xl space-y-5 px-6 py-8 sm:px-8">
        <nav
          aria-label="Ruta de navegación administrativa"
          className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400"
        >
          <Link href="/admin/dashboard?tab=resumen" className="hover:text-[#CC0E35] dark:hover:text-[#F43F5E]">
            Gestor de Contenidos
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[#1E1E1E] dark:text-gray-50">Guías y Documentación</span>
        </nav>

        <GuiasCmsTable initialGuias={guias} />
      </main>
    </div>
  );
}
