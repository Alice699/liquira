"use client";

import { cn } from "@/lib/utils";
import { TRANSACTION_STATE_META, toneClasses } from "@/lib/arc/state";
import type { TransactionState } from "@/lib/arc/types";

export function StatusPanel({
  helper,
  state,
  compact = false,
}: {
  helper?: string;
  state: TransactionState;
  compact?: boolean;
}) {
  const meta = TRANSACTION_STATE_META[state];

  return (
    <div className={`rounded-3xl border ${compact ? "p-4" : "p-5"} ${toneClasses(meta.tone)}`}>
      <div key={state} className="surface-enter">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-[0.72rem] uppercase tracking-[0.24em] text-muted/66">Status</p>
            <p className="text-lg font-semibold text-ink">{meta.label}</p>
            <p className={`max-w-2xl text-sm text-muted/84 ${compact ? "leading-6" : "leading-7"}`}>{meta.description}</p>
          </div>
          <div
            className={cn(
              "rounded-full border border-line/10 px-3 py-2 text-xs font-medium uppercase tracking-[0.18em] text-muted/72 transition-transform",
              state === "confirmed" || state === "submitted" ? "status-pulse" : "",
            )}
          >
            {meta.iconLabel}
          </div>
        </div>
        <div className={`mt-4 grid gap-3 text-sm text-muted/82 ${compact ? "xl:grid-cols-1" : "lg:grid-cols-2"}`}>
          <div className={`rounded-2xl border border-line/10 bg-white/[0.03] ${compact ? "p-3.5" : "p-4"}`}>
            <p className="text-[0.72rem] uppercase tracking-[0.22em] text-muted/62">Recommended next action</p>
            <p className={`mt-2 text-muted/88 ${compact ? "leading-6" : "leading-7"}`}>{meta.recoveryAction}</p>
          </div>
          <div className={`rounded-2xl border border-line/10 bg-white/[0.03] ${compact ? "p-3.5" : "p-4"}`}>
            <p className="text-[0.72rem] uppercase tracking-[0.22em] text-muted/62">Activity follow-through</p>
            <p className={`mt-2 text-muted/88 ${compact ? "leading-6" : "leading-7"}`}>
              {helper ?? `Activity rows use the ${meta.activityLabel.toLowerCase()} label for this state.`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
