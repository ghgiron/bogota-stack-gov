"use client";

import { RefreshCw } from "lucide-react";
import type React from "react";
import { useEffect, useId, useRef } from "react";

interface ConfirmDeleteDialogProps {
  isOpen: boolean;
  title: string;
  itemName: string;
  description: string;
  isDeleting?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export const ConfirmDeleteDialog: React.FC<ConfirmDeleteDialogProps> = ({
  isOpen,
  title,
  itemName,
  description,
  isDeleting = false,
  onCancel,
  onConfirm,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cancelBtnRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
        requestAnimationFrame(() => cancelBtnRef.current?.focus());
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onCancel}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-[8px] border border-[#E5E7EB] bg-white p-0 text-[#1E1E1E] shadow-lg backdrop:bg-black/45"
    >
      <div className="space-y-4 p-6">
        <h1 id={titleId} className="font-heading text-lg font-bold text-[#1E1E1E]">
          {title}
        </h1>

        <div className="rounded-[5px] border border-[#E5E7EB] bg-[#F8F9FA] px-3.5 py-2.5 text-xs font-medium text-[#1E1E1E]">
          {itemName}
        </div>

        <p className="text-sm leading-relaxed text-gray-600">{description}</p>

        <div className="flex items-center justify-end gap-2.5 border-t border-[#E5E7EB] pt-4">
          <button
            ref={cancelBtnRef}
            type="button"
            disabled={isDeleting}
            onClick={onCancel}
            className="inline-flex min-h-[44px] items-center justify-center rounded-[5px] border border-[#E5E7EB] bg-white px-4 py-2 font-heading text-xs font-semibold text-[#1E1E1E] hover:bg-[#F8F9FA]"
          >
            Cancelar
          </button>
          <button
            type="button"
            disabled={isDeleting}
            onClick={onConfirm}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[5px] bg-[#CC0E35] px-4 py-2 font-heading text-xs font-semibold text-white hover:bg-[#a80b2b] disabled:opacity-60"
          >
            {isDeleting && <RefreshCw className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />}
            <span>Eliminar definitivamente</span>
          </button>
        </div>
      </div>
    </dialog>
  );
};
