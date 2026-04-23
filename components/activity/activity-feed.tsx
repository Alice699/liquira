"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { useActivity } from "@/components/providers/activity-provider";
import { TRANSACTION_STATE_META, toneClasses } from "@/lib/arc/state";
import type { TransactionKind, TransactionState } from "@/lib/arc/types";
import { formatTimestamp } from "@/lib/utils";

const typeFilters: Array<TransactionKind | "all"> = ["all", "bridge", "swap", "send"];
const stateFilters: Array<TransactionState | "all"> = [
  "all",
  "awaiting_wallet_confirmation",
  "submitted",
  "confirmed",
  "failed",
  "rejected_by_user",
  "unknown_needs_manual_check",
];

export function ActivityFeed({ limit, compact = false }: { limit?: number; compact?: boolean }) {
  const { activities } = useActivity();
  const [kind, setKind] = useState<TransactionKind | "all">("all");
  const [state, setState] = useState<TransactionState | "all">("all");

  const filtered = useMemo(() => {
    const nextItems = activities.filter((item) => {
      const kindMatch = kind === "all" || item.kind === kind;
      const stateMatch = state === "all" || item.state === state;
      return kindMatch && stateMatch;
    });

    return typeof limit === "number" ? nextItems.slice(0, limit) : nextItems;
  }, [activities, kind, limit, state]);

  return (
    <section className={compact ? "space-y-4" : "space-y-5"}>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-[0.72rem] uppercase tracking-[0.24em] text-muted/64">Activity</p>
          <h2 className={`mt-3 font-display font-bold tracking-[-0.045em] text-ink ${compact ? "text-[1.65rem]" : "text-[2rem]"}`}>
            Transaction history
          </h2>
          <p className={`mt-3 max-w-[64ch] text-sm text-muted/88 ${compact ? "leading-6" : "leading-7"}`}>
            Activity keeps status, timing, and explorer follow-through visible after execution while toasts remain short-lived.
          </p>
        </div>
        <div className={`flex flex-wrap gap-2 ${compact ? "xl:max-w-[16rem]" : ""}`}>
          {typeFilters.map((filter) => (
            <button
              key={filter}
              className={`rounded-full border px-3 py-2 text-xs font-medium uppercase tracking-[0.16em] transition ${
                kind === filter ? "border-line/18 bg-white/[0.06] text-ink" : "border-line/10 text-muted/78 hover:border-line/18 hover:bg-white/[0.03]"
              }`}
              onClick={() => setKind(filter)}
              type="button"
            >
              {filter === "all" ? "All types" : filter}
            </button>
          ))}
        </div>
      </div>

      {!limit ? (
        <div className="flex flex-wrap gap-2">
          {stateFilters.map((filter) => (
            <button
              key={filter}
              className={`rounded-full border px-3 py-2 text-xs font-medium uppercase tracking-[0.16em] transition ${
                state === filter ? "border-line/18 bg-white/[0.06] text-ink" : "border-line/10 text-muted/78 hover:border-line/18 hover:bg-white/[0.03]"
              }`}
              onClick={() => setState(filter)}
              type="button"
            >
              {filter === "all" ? "All states" : TRANSACTION_STATE_META[filter].label}
            </button>
          ))}
        </div>
      ) : null}

      {filtered.length === 0 ? (
        <div className={`rounded-[28px] border border-dashed border-line/12 bg-white/[0.02] ${compact ? "p-6" : "p-8"}`}>
          <p className="text-lg font-semibold text-ink">No activity yet</p>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted/86">
            Completed and in-flight treasury actions will appear here once a bridge, swap, or send enters the workflow.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link className="inline-flex items-center rounded-full border border-line/10 px-4 py-2 text-sm font-medium text-ink transition hover:border-line/20 hover:bg-white/[0.05]" href="/app/move/bridge">
              Open bridge
            </Link>
            <Link className="inline-flex items-center rounded-full border border-line/10 px-4 py-2 text-sm font-medium text-ink transition hover:border-line/20 hover:bg-white/[0.05]" href="/app/move/swap">
              Review swap scope
            </Link>
            <Link className="inline-flex items-center rounded-full border border-line/10 px-4 py-2 text-sm font-medium text-ink transition hover:border-line/20 hover:bg-white/[0.05]" href="/app/move/send">
              Open send
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => {
            const meta = TRANSACTION_STATE_META[item.state];

            return (
              <article key={item.id} className={`overflow-hidden rounded-[28px] border ${compact ? "p-4" : "p-5"} ${toneClasses(meta.tone)}`}>
                <div className="flex min-w-0 flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-line/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-muted/72">
                        {item.kind}
                      </span>
                      <span className="rounded-full border border-line/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-muted/72">
                        {meta.activityLabel}
                      </span>
                    </div>
                    <p className="text-lg font-semibold text-ink">{item.title}</p>
                    <p className={`max-w-2xl break-words text-sm text-muted/86 ${compact ? "leading-6" : "leading-7"}`}>{item.description}</p>
                  </div>
                  <div className={`min-w-0 space-y-2 text-sm text-muted/76 lg:w-[13.5rem] lg:shrink-0 lg:text-right ${compact ? "lg:min-w-[9rem]" : ""}`}>
                    <p>{item.amount}</p>
                    <p>{formatTimestamp(item.updatedAt)}</p>
                    {item.txHash ? <p className="truncate">{item.txHash}</p> : null}
                  </div>
                </div>

                <div className="mt-4 grid min-w-0 gap-3 text-sm text-muted/82 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
                  <div className="min-w-0">
                    <p className="break-words leading-7">
                      {item.fromChain ? `${item.fromChain} -> ${item.toChain ?? "Arc Testnet"}` : item.toChain ?? "Arc Testnet"} | {item.assetLabel}
                    </p>
                  </div>
                  {item.explorerUrl ? (
                    <Link
                      className="inline-flex items-center justify-center self-start rounded-full border border-line/10 px-3 py-2 text-sm font-medium text-ink transition hover:border-line/20 hover:bg-white/[0.05] lg:self-center"
                      href={item.explorerUrl}
                      target="_blank"
                    >
                      Open explorer
                    </Link>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
