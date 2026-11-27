import { AdminDashboardClient } from "@/components/admin/cms/AdminDashboardClient";
import { obtenerDatosDashboardCms } from "@/lib/actions/cms";
import type { Metadata } from "next";
import { Suspense } from "react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Panel de Administración | Alcaldía de Bogotá",
  description:
    "Resumen general, gestión de componentes UI y especificaciones de APIs de la Alcaldía de Bogotá.",
};

export default async function AdminDashboardPage() {
  const { guias, componentes, apis } = await obtenerDatosDashboardCms();

  return (
    <Suspense
      fallback={
        <div className="flex flex-1 items-center justify-center p-12 text-sm text-gray-600 dark:text-gray-400">
          Cargando Gestor de Contenidos — Alcaldía de Bogotá...
        </div>
      }
    >
      <AdminDashboardClient
        initialGuias={guias}
        initialComponentes={componentes}
        initialApis={apis}
      />
    </Suspense>
  );
}
