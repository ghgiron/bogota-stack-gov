import { AdminHeader } from "@/components/admin/AdminHeader";
import { GuiaCmsEditor } from "@/components/admin/guias/GuiaCmsEditor";
import { obtenerGuiaPorId } from "@/lib/actions/cms";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

interface PageProps {
  params: {
    id: string;
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  if (params.id === "nueva") {
    return {
      title: "Nueva Guía Técnica | Alcaldía de Bogotá",
    };
  }

  const guia = await obtenerGuiaPorId(params.id);
  return {
    title: guia
      ? `Editar ${guia.codigo}: ${guia.titulo} | Alcaldía de Bogotá`
      : "Guía no encontrada | Alcaldía de Bogotá",
  };
}

export default async function AdminGuiaEditPage({ params }: PageProps) {
  const isNew = params.id === "nueva";
  const guia = isNew ? null : await obtenerGuiaPorId(params.id);

  if (!isNew && !guia) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-1 flex-col bg-[#F8F9FA] dark:bg-[#0B0F17]">
      <AdminHeader
        title={isNew ? "Nueva Guía Técnica" : `Editar Guía ${guia?.codigo}`}
        subtitle={
          isNew
            ? "Define los metadatos y organiza dinámicamente las secciones de texto y código."
            : guia?.titulo
        }
      />

      <main className="mx-auto w-full max-w-5xl space-y-5 px-6 py-8 sm:px-8">
        <nav
          aria-label="Ruta de navegación administrativa"
          className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400"
        >
          <Link href="/admin/dashboard?tab=resumen" className="hover:text-[#CC0E35] dark:hover:text-[#F43F5E]">
            Gestor de Contenidos
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/admin/guias" className="hover:text-[#CC0E35] dark:hover:text-[#F43F5E]">
            Guías y Documentación
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[#1E1E1E] dark:text-gray-50">
            {isNew ? "Nueva Guía" : `${guia?.codigo} ${guia?.titulo}`}
          </span>
        </nav>

        <GuiaCmsEditor initialGuia={guia} />
      </main>
    </div>
  );
}
