"use client";

import { useWallet } from "@/components/providers/wallet-provider";
import { TREASURY_SUMMARY } from "@/lib/mock-data";
import { formatUsdAmount } from "@/lib/utils";

export function TreasuryOverview() {
  const { arcBalance, status } = useWallet();
  const liveArcValue = Number(arcBalance ?? 0);
  const [primarySummary, ...secondarySummary] = TREASURY_SUMMARY;

  return (
    <section className="space-y-6">
      <div>
        <p className="text-[0.72rem] uppercase tracking-[0.24em] text-muted/64">Treasury overview</p>
        <h2 className="mt-3 max-w-[15ch] font-display text-[2.25rem] font-bold leading-[0.99] tracking-[-0.055em] text-ink xl:text-[2.75rem] 2xl:text-[2.95rem]">
          Treasury posture with clearer liquidity visibility.
        </h2>
        <p className="mt-4 max-w-[68ch] text-[0.98rem] leading-8 text-muted/88">
          Liquira combines the connected Arc wallet balance with a treasury operating view built for capital movement, settlement visibility, and low-anxiety execution.
        </p>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.28fr_0.72fr] 2xl:grid-cols-[1.34fr_0.66fr]">
        <article className="rounded-[34px] border border-line/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.015))] p-7 shadow-panel xl:p-8">
          <p className="text-[0.72rem] uppercase tracking-[0.24em] text-muted/64">Arc live wallet balance</p>
          <p className="mt-8 font-display text-[clamp(4rem,7.8vw,6.4rem)] font-extrabold tracking-[-0.075em] text-ink">
            {status === "connected" ? formatUsdAmount(liveArcValue) : "--"}
          </p>
          <p className="mt-5 max-w-[56ch] text-[0.98rem] leading-8 text-muted/88">
            Arc Testnet uses USDC as the native gas asset, so the connected balance can be read directly through the Arc RPC without relying on a token contract lookup.
          </p>
          <div className="mt-9 grid gap-4 border-t border-line/8 pt-6 text-sm text-muted/84 md:grid-cols-3">
            <div>
              <p className="text-[0.72rem] uppercase tracking-[0.2em] text-muted/58">Environment</p>
              <p className="mt-2 font-medium text-ink">Arc Testnet</p>
            </div>
            <div>
              <p className="text-[0.72rem] uppercase tracking-[0.2em] text-muted/58">Asset model</p>
              <p className="mt-2 font-medium text-ink">USDC-native gas</p>
            </div>
            <div>
              <p className="text-[0.72rem] uppercase tracking-[0.2em] text-muted/58">Visibility</p>
              <p className="mt-2 font-medium text-ink">Live wallet-linked read</p>
            </div>
          </div>
        </article>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-1">
          <article className="rounded-[30px] border border-line/8 bg-white/[0.03] p-6 md:col-span-2 xl:col-span-1">
            <p className="text-[0.72rem] uppercase tracking-[0.22em] text-muted/62">{primarySummary.label}</p>
            <p className="mt-5 font-display text-[2.5rem] font-bold tracking-[-0.06em] text-ink">{primarySummary.value}</p>
            <p className="mt-4 text-sm leading-7 text-muted/86">{primarySummary.detail}</p>
          </article>
          {secondarySummary.map((item) => (
            <article key={item.label} className="rounded-[30px] border border-line/8 bg-white/[0.03] p-6">
              <p className="text-[0.72rem] uppercase tracking-[0.22em] text-muted/62">{item.label}</p>
              <p className="mt-5 font-display text-[2.1rem] font-bold tracking-[-0.055em] text-ink">{item.value}</p>
              <p className="mt-4 text-sm leading-7 text-muted/86">{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
