"use client";

import Link from "next/link";

import { useActivity } from "@/components/providers/activity-provider";

export function ActivitySummary({ compact = false }: { compact?: boolean }) {
  const { activities } = useActivity();

  const confirmed = activities.filter((item) => item.state === "confirmed").length;
  const pending = activities.filter(
    (item) => item.state === "submitted" || item.state === "pending_onchain" || item.state === "awaiting_wallet_confirmation",
  ).length;
  const needsReview = activities.filter(
    (item) =>
      item.state === "failed" ||
      item.state === "rejected_by_user" ||
      item.state === "replaced_or_dropped" ||
      item.state === "unknown_needs_manual_check",
  ).length;

  return (
    <div className={compact ? "space-y-3.5" : "space-y-4"}>
      <section className={`rounded-[30px] border border-line/8 bg-white/[0.03] ${compact ? "p-4" : "p-5"}`}>
        <p className="text-[0.72rem] uppercase tracking-[0.24em] text-muted/62">Activity posture</p>
        <div className={`mt-4 grid gap-3 ${compact ? "sm:grid-cols-3 xl:grid-cols-1" : ""}`}>
          {[
            ["Confirmed", confirmed.toString()],
            ["In flight", pending.toString()],
            ["Needs review", needsReview.toString()],
          ].map(([label, value]) => (
            <div key={label} className={`rounded-[20px] border border-line/8 bg-white/[0.022] ${compact ? "px-4 py-3.5" : "px-4 py-4"}`}>
              <p className="text-[0.72rem] uppercase tracking-[0.22em] text-muted/58">{label}</p>
              <p className={`mt-3 font-display font-bold tracking-[-0.05em] text-ink ${compact ? "text-[1.75rem]" : "text-[2rem]"}`}>{value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={`rounded-[30px] border border-line/8 bg-white/[0.03] ${compact ? "p-4" : "p-5"}`}>
        <p className="text-[0.72rem] uppercase tracking-[0.24em] text-muted/62">Next actions</p>
        <div className="mt-4 grid gap-2.5">
          {[
            ["/app/move/bridge", "Bridge liquidity"],
            ["/app/move/swap", "Review swap scope"],
            ["/app/move/send", "Send funds"],
          ].map(([href, label]) => (
            <Link
              key={href}
              className={`rounded-full border border-line/10 px-4 text-sm font-medium text-ink transition hover:border-line/20 hover:bg-white/[0.05] ${compact ? "py-2.5" : "py-3"}`}
              href={href}
            >
              {label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
