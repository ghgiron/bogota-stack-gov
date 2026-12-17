"use client";

import type { MatrixBlockContent } from "@/types/guide";
import { ChevronDown, ChevronRight, ChevronsDownUp, Search } from "lucide-react";
import type React from "react";
import { Fragment, useMemo, useState } from "react";

interface ExpandableMatrixBlockProps {
  matrix: MatrixBlockContent;
}

export const ExpandableMatrixBlock: React.FC<ExpandableMatrixBlockProps> = ({ matrix }) => {
  const columns = matrix.columns || [];
  const rows = matrix.rows || [];
  const title = matrix.title || "Tabla Técnica";

  // Tablas muy largas (ej. "Siglas y términos" con 36 filas o > 12 filas) inician colapsadas en acordeón
  const isLongGlossaryOrList =
    title.toLowerCase().includes("siglas") || rows.length > 12;
  const [isAccordionOpen, setIsAccordionOpen] = useState<boolean>(!isLongGlossaryOrList);
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Tablas extensas (>= 4 columnas o texto denso) muestran columnas clave y detalle expandible por fila
  const hasDenseColumns =
    columns.length >= 4 ||
    rows.some((r) =>
      columns.some((c) => (r.cells[c.key] || "").length > 110),
    );

  const summaryColumnCount = hasDenseColumns ? Math.min(3, columns.length) : columns.length;
  const summaryColumns = columns.slice(0, summaryColumnCount);
  const detailColumns = hasDenseColumns ? columns.slice(summaryColumnCount) : [];

  const [expandedRowIds, setExpandedRowIds] = useState<Record<string, boolean>>({});

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((row) =>
      columns.some((col) => (row.cells[col.key] || "").toLowerCase().includes(q)),
    );
  }, [rows, columns, searchQuery]);

  const allExpanded =
    filteredRows.length > 0 &&
    filteredRows.every((r, idx) => expandedRowIds[r.id || `row-${idx}`]);

  const toggleRow = (rowKey: string) => {
    setExpandedRowIds((prev) => ({
      ...prev,
      [rowKey]: !prev[rowKey],
    }));
  };

  const toggleAllRows = () => {
    if (allExpanded) {
      setExpandedRowIds({});
    } else {
      const next: Record<string, boolean> = {};
      filteredRows.forEach((r, idx) => {
        next[r.id || `row-${idx}`] = true;
      });
      setExpandedRowIds(next);
    }
  };

  const renderTable = () => (
    <div className="space-y-3">
      {/* Barra de búsqueda para listas extensas o control de expandir todo */}
      {(isLongGlossaryOrList || detailColumns.length > 0) && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          {isLongGlossaryOrList ? (
            <div className="relative w-full max-w-xs">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-gray-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filtrar términos..."
                aria-label={`Filtrar en ${title}`}
                className="h-9 w-full rounded-[5px] border border-[#E5E7EB] bg-white pr-3 pl-8 text-xs text-[#1E1E1E] placeholder:text-gray-400 focus:border-[#CC0E35] focus:outline-none focus:ring-1 focus:ring-[#CC0E35] dark:border-gray-800 dark:bg-[#0B0F17] dark:text-gray-50"
              />
            </div>
          ) : (
            <span className="font-mono text-[11px] text-gray-500 dark:text-gray-400">
              {detailColumns.length > 0
                ? "Selecciona una fila para ver las columnas de detalle"
                : ""}
            </span>
          )}

          {detailColumns.length > 0 && (
            <button
              type="button"
              onClick={toggleAllRows}
              className="inline-flex items-center gap-1.5 rounded-[5px] border border-[#E5E7EB] bg-[#F8F9FA] px-2.5 py-1.5 text-xs font-medium text-[#1E1E1E] transition-colors hover:border-[#CC0E35] hover:text-[#CC0E35] dark:border-gray-800 dark:bg-[#0B0F17] dark:text-gray-200 dark:hover:border-[#F43F5E] dark:hover:text-[#F43F5E]"
            >
              <ChevronsDownUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{allExpanded ? "Contraer detalle" : "Expandir todo el detalle"}</span>
            </button>
          )}
        </div>
      )}

      <div
        tabIndex={0}
        role="region"
        aria-label={title}
        className="overflow-x-auto rounded-[6px] border border-[#E5E7EB] bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CC0E35] dark:border-gray-800 dark:bg-[#111827]"
      >
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#E5E7EB] bg-[#F8F9FA] font-heading text-xs font-semibold tracking-wide text-[#1E1E1E] uppercase dark:border-gray-800 dark:bg-[#0F1623] dark:text-gray-100">
              {summaryColumns.map((col) => (
                <th key={col.key} scope="col" className="px-4 py-3 sm:px-5">
                  {col.label}
                </th>
              ))}
              {detailColumns.length > 0 && (
                <th scope="col" className="w-28 px-4 py-3 text-right sm:px-5">
                  Detalle
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB] bg-white dark:divide-gray-800 dark:bg-[#111827]">
            {filteredRows.length === 0 ? (
              <tr>
                <td
                  colSpan={summaryColumns.length + (detailColumns.length > 0 ? 1 : 0)}
                  className="px-4 py-6 text-center text-xs text-gray-500 dark:text-gray-400"
                >
                  No se encontraron registros que coincidan con &ldquo;{searchQuery}&rdquo;.
                </td>
              </tr>
            ) : (
              filteredRows.map((row, rIdx) => {
                const rowKey = row.id || `row-${rIdx}`;
                const isExpanded = Boolean(expandedRowIds[rowKey]);

                return (
                  <Fragment key={rowKey}>
                    <tr className="align-top transition-colors hover:bg-[#F8F9FA]/70 dark:hover:bg-gray-800/60">
                      {summaryColumns.map((col, cIdx) => {
                        const cellValue = row.cells[col.key] || "—";
                        const isAcronymCol =
                          col.key === "sigla" || col.key === "num" || col.key === "fase";

                        return cIdx === 0 ? (
                          <th
                            key={col.key}
                            scope="row"
                            className={`px-4 py-3.5 text-xs font-semibold text-[#1E1E1E] sm:px-5 dark:text-gray-50 ${
                              isAcronymCol ? "font-mono whitespace-nowrap" : "font-heading"
                            }`}
                          >
                            {cellValue}
                          </th>
                        ) : (
                          <td
                            key={col.key}
                            className="px-4 py-3.5 text-xs leading-relaxed text-gray-600 sm:px-5 sm:text-[13px] dark:text-gray-300"
                          >
                            {cellValue}
                          </td>
                        );
                      })}

                      {detailColumns.length > 0 && (
                        <td className="px-4 py-3 text-right sm:px-5">
                          <button
                            type="button"
                            onClick={() => toggleRow(rowKey)}
                            aria-expanded={isExpanded}
                            className="inline-flex items-center gap-1 rounded-[5px] border border-[#E5E7EB] bg-[#F8F9FA] px-2.5 py-1 text-[11px] font-semibold text-[#1E1E1E] transition-colors hover:border-[#CC0E35] hover:text-[#CC0E35] dark:border-gray-700 dark:bg-[#0B0F17] dark:text-gray-200 dark:hover:border-[#F43F5E] dark:hover:text-[#F43F5E]"
                          >
                            {isExpanded ? (
                              <>
                                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Ocultar</span>
                              </>
                            ) : (
                              <>
                                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Ver más</span>
                              </>
                            )}
                          </button>
                        </td>
                      )}
                    </tr>

                    {detailColumns.length > 0 && isExpanded && (
                      <tr className="bg-[#F8F9FA]/80 dark:bg-[#0B0F17]/80">
                        <td
                          colSpan={summaryColumns.length + 1}
                          className="border-t border-dashed border-[#E5E7EB] px-4 py-4 sm:px-6 dark:border-gray-800"
                        >
                          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {detailColumns.map((col) => (
                              <div key={col.key} className="space-y-1">
                                <dt className="font-heading text-[11px] font-bold tracking-wide text-[#CC0E35] uppercase dark:text-[#F43F5E]">
                                  {col.label}
                                </dt>
                                <dd className="text-xs leading-relaxed text-gray-700 sm:text-[13px] dark:text-gray-300">
                                  {row.cells[col.key] || "—"}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  // Si es una tabla extensa en filas (ej. Siglas y términos), envolver en acordeón colapsable
  if (isLongGlossaryOrList) {
    return (
      <div className="rounded-[6px] border border-[#E5E7EB] bg-white dark:border-gray-800 dark:bg-[#111827]">
        <button
          type="button"
          onClick={() => setIsAccordionOpen((prev) => !prev)}
          aria-expanded={isAccordionOpen}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F8F9FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CC0E35] dark:hover:bg-gray-800/50"
        >
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="font-heading text-base font-bold text-[#1E1E1E] sm:text-lg dark:text-gray-50">
                {title}
              </h3>
              <span className="rounded-[4px] border border-[#E5E7EB] bg-[#F8F9FA] px-2 py-0.5 font-mono text-[11px] font-medium text-gray-600 dark:border-gray-700 dark:bg-[#0B0F17] dark:text-gray-300">
                {rows.length} elementos
              </span>
            </div>
            {matrix.description && (
              <p className="mt-1 text-xs leading-relaxed text-gray-600 sm:text-sm dark:text-gray-400">
                {matrix.description}
              </p>
            )}
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-[5px] border border-[#E5E7EB] bg-[#F8F9FA] px-2.5 py-1.5 text-xs font-semibold text-[#1E1E1E] dark:border-gray-700 dark:bg-[#0B0F17] dark:text-gray-200">
            {isAccordionOpen ? (
              <>
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Contraer</span>
              </>
            ) : (
              <>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Desplegar</span>
              </>
            )}
          </span>
        </button>

        {isAccordionOpen && (
          <div className="border-t border-[#E5E7EB] p-4 sm:p-5 dark:border-gray-800">
            {renderTable()}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-heading text-lg font-bold text-[#1E1E1E] sm:text-xl dark:text-gray-50">
          {title}
        </h3>
        {matrix.description && (
          <p className="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            {matrix.description}
          </p>
        )}
      </div>

      {renderTable()}
    </div>
  );
};
