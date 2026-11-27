import { Plus } from "lucide-react";
import Link from "next/link";
import type React from "react";

export interface AdminHeaderProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  actionHref?: string;
  onActionClick?: () => void;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({
  title,
  subtitle,
  actionLabel,
  actionHref,
  onActionClick,
}) => {
  return (
    <header className="border-b border-[#E5E7EB] bg-white px-6 py-5 sm:px-8 dark:border-gray-800 dark:bg-[#111827]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-heading text-[11px] font-semibold tracking-wider text-gray-500 uppercase dark:text-gray-400">
            Alcaldía de Bogotá · Gestor de Contenidos
          </p>
          <h1 className="mt-1 font-heading text-2xl font-bold tracking-tight text-[#1E1E1E] dark:text-gray-50">
            {title}
          </h1>
          {subtitle && <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{subtitle}</p>}
        </div>

        {actionLabel && actionHref && (
          <Link
            href={actionHref}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-[5px] bg-[#CC0E35] px-4 py-2.5 font-heading text-xs font-semibold text-white transition-colors hover:bg-[#a80b2b] dark:bg-[#E11D48] dark:hover:bg-[#BE123C]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{actionLabel}</span>
          </Link>
        )}

        {actionLabel && !actionHref && onActionClick && (
          <button
            type="button"
            onClick={onActionClick}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-[5px] bg-[#CC0E35] px-4 py-2.5 font-heading text-xs font-semibold text-white transition-colors hover:bg-[#a80b2b] dark:bg-[#E11D48] dark:hover:bg-[#BE123C]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{actionLabel}</span>
          </button>
        )}
      </div>
    </header>
  );
};
