"use client";

import { X } from "lucide-react";

type ReviewItem = {
  label: string;
  value: string;
};

export function ReviewSheet({
  actionLabel,
  isOpen,
  note,
  onClose,
  onConfirm,
  rows,
  title,
}: {
  actionLabel: string;
  isOpen: boolean;
  note: string;
  onClose: () => void;
  onConfirm: () => void;
  rows: ReviewItem[];
  title: string;
}) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-end bg-[rgba(4,8,18,0.72)] p-4 backdrop-blur-sm">
      <div className="w-full max-w-xl rounded-[30px] border border-line/10 bg-[linear-gradient(180deg,rgba(13,20,32,0.96),rgba(8,14,24,0.98))] p-6 shadow-shell">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[0.72rem] uppercase tracking-[0.24em] text-muted/64">Transaction review</p>
            <h3 className="mt-3 font-display text-[1.9rem] font-bold tracking-[-0.045em] text-ink">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-muted/86">{note}</p>
          </div>
          <button
            aria-label="Close review"
            className="rounded-full border border-line/10 p-2 text-muted/84 transition hover:border-line/20 hover:bg-white/[0.05] hover:text-ink"
            onClick={onClose}
            type="button"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 space-y-3">
          {rows.map((row) => (
            <div key={row.label} className="flex items-center justify-between rounded-2xl border border-line/8 bg-white/[0.03] px-4 py-3">
              <p className="text-sm text-muted/72">{row.label}</p>
              <p className="text-sm font-medium text-ink">{row.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <button
            className="rounded-full border border-line/10 px-4 py-3 text-sm font-semibold text-ink transition hover:border-line/20 hover:bg-white/[0.05]"
            onClick={onClose}
            type="button"
          >
            Continue editing
          </button>
          <button
            className="rounded-full bg-white px-4 py-3 text-sm font-semibold text-[#0b1421] transition hover:bg-white/92"
            onClick={onConfirm}
            type="button"
          >
            {actionLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
