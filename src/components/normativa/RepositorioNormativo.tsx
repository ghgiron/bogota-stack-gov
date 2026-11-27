"use client";

import type { NormativaDistrital } from "@/lib/firebase/normativa";
import type React from "react";
import { useId, useMemo, useState } from "react";

interface RepositorioNormativoProps {
  initialNormativas: NormativaDistrital[];
}

export const RepositorioNormativo: React.FC<RepositorioNormativoProps> = ({
  initialNormativas,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTheme, setSelectedTheme] = useState("all");

  const searchInputId = useId();
  const themeSelectId = useId();

  const tematicas = useMemo(() => {
    const list = Array.from(new Set(initialNormativas.map((n) => n.tematica).filter(Boolean)));
    list.sort();
    return list;
  }, [initialNormativas]);

  const filteredData = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return initialNormativas.filter((item) => {
      const matchesTheme = selectedTheme === "all" || item.tematica === selectedTheme;
      if (!matchesTheme) return false;
      if (!q) return true;

      return (
        item.titulo.toLowerCase().includes(q) ||
        item.descripcion.toLowerCase().includes(q) ||
        item.entidadEmisora.toLowerCase().includes(q) ||
        item.tematica.toLowerCase().includes(q) ||
        item.nivelObligatoriedad.toLowerCase().includes(q)
      );
    });
  }, [initialNormativas, searchQuery, selectedTheme]);

  return (
    <section
      id="repositorio-normativo"
      tabIndex={-1}
      aria-labelledby="normativa-heading"
      className="scroll-mt-28 border-t border-[#E5E7EB] pt-10"
    >
      <h2 id="normativa-heading" className="font-heading text-2xl font-bold text-[#1E1E1E]">
        Repositorio Normativo Distrital
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-gray-600">
        Instrumentos jurídicos vigentes que respaldan la adopción de Bogotá Stack, la
        interoperabilidad entre entidades y la atención digital a la ciudadanía.
      </p>

      <search className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="w-full sm:flex-1">
          <label htmlFor={searchInputId} className="sr-only">
            Filtrar instrumento jurídico
          </label>
          <input
            id={searchInputId}
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filtrar por decreto, ley, temática o entidad..."
            className="min-h-[40px] w-full rounded-[5px] border border-[#E5E7EB] bg-white px-3.5 py-2 text-sm text-[#1E1E1E] placeholder:text-gray-400"
          />
        </div>

        <div className="w-full sm:w-64">
          <label htmlFor={themeSelectId} className="sr-only">
            Filtrar por temática
          </label>
          <select
            id={themeSelectId}
            value={selectedTheme}
            onChange={(e) => setSelectedTheme(e.target.value)}
            className="min-h-[40px] w-full rounded-[5px] border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#1E1E1E]"
          >
            <option value="all">Todas las temáticas</option>
            {tematicas.map((theme) => (
              <option key={theme} value={theme}>
                {theme}
              </option>
            ))}
          </select>
        </div>
      </search>

      <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
        <span>
          Mostrando {filteredData.length} de {initialNormativas.length} normas
        </span>
        {(searchQuery || selectedTheme !== "all") && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedTheme("all");
            }}
            className="font-medium text-[#CC0E35] underline"
          >
            Restablecer filtros
          </button>
        )}
      </div>

      <div
        tabIndex={0}
        role="region"
        aria-label="Tabla de instrumentos del Repositorio Normativo"
        className="mt-4 overflow-x-auto rounded-[6px] border border-[#E5E7EB]"
      >
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#E5E7EB] bg-[#F8F9FA] font-heading text-xs font-semibold text-[#1E1E1E]">
              <th scope="col" className="px-4 py-3">
                Instrumento
              </th>
              <th scope="col" className="px-4 py-3">
                Alcance
              </th>
              <th scope="col" className="px-4 py-3">
                Entidad Emisora
              </th>
              <th scope="col" className="px-4 py-3">
                Nivel
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB] bg-white">
            {filteredData.length > 0 ? (
              filteredData.map((norm) => (
                <tr key={norm.id || norm.titulo} className="align-top hover:bg-[#F8F9FA]/60">
                  <td className="px-4 py-3.5 font-medium text-[#1E1E1E]">{norm.titulo}</td>
                  <td className="px-4 py-3.5 text-gray-600">{norm.descripcion}</td>
                  <td className="px-4 py-3.5 text-gray-600">{norm.entidadEmisora}</td>
                  <td className="px-4 py-3.5 whitespace-nowrap text-xs font-medium text-[#1E1E1E]">
                    {norm.nivelObligatoriedad}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-sm text-gray-500">
                  No se encontraron instrumentos jurídicos para los criterios seleccionados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};
