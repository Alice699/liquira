"use client";

import { useWallet } from "@/components/providers/wallet-provider";
import { TREASURY_BALANCE_PREVIEW } from "@/lib/mock-data";
import { formatUsdAmount } from "@/lib/utils";

export function BalanceTable() {
  const { arcBalance, status } = useWallet();

  return (
    <section className="space-y-6">
      <div>
        <p className="text-[0.72rem] uppercase tracking-[0.24em] text-muted/64">Balances</p>
        <h2 className="mt-3 font-display text-[2.05rem] font-bold tracking-[-0.05em] text-ink xl:text-[2.25rem]">Treasury balances by chain</h2>
        <p className="mt-3 max-w-[68ch] text-[0.98rem] leading-8 text-muted/88">
          Review connected Arc balance visibility alongside the staged multi-chain treasury surface used to track broader operating posture.
        </p>
      </div>

      <div className="overflow-hidden rounded-[32px] border border-line/8 bg-white/[0.03]">
        <div className="hidden grid-cols-[1.55fr_0.78fr_0.95fr_1fr] gap-4 border-b border-line/8 px-6 py-4 text-[0.72rem] uppercase tracking-[0.22em] text-muted/62 lg:grid">
          <span>Chain</span>
          <span>Asset</span>
          <span>Balance</span>
          <span>Coverage</span>
        </div>
        <div className="divide-y divide-line/8">
          {TREASURY_BALANCE_PREVIEW.map((row) => {
            const liveValue =
              row.chain === "Arc Testnet" && status === "connected"
                ? formatUsdAmount(arcBalance ?? 0)
                : row.balance;

            return (
              <div key={row.chain} className="px-6 py-5 text-sm text-muted/84">
                <div className="grid gap-4 lg:grid-cols-[1.55fr_0.78fr_0.95fr_1fr] lg:items-start lg:gap-4">
                  <div>
                    <p className="font-semibold text-ink">{row.chain}</p>
                    <p className="mt-2 max-w-[34ch] text-xs leading-6 text-muted/74">{row.status}</p>
                  </div>
                  <div className="grid gap-1 lg:block">
                    <span className="text-[0.72rem] uppercase tracking-[0.22em] text-muted/58 lg:hidden">Asset</span>
                    <p>{row.asset}</p>
                  </div>
                  <div className="grid gap-1 lg:block">
                    <span className="text-[0.72rem] uppercase tracking-[0.22em] text-muted/58 lg:hidden">Balance</span>
                    <p className="font-semibold text-ink">{liveValue}</p>
                  </div>
                  <div className="grid gap-1 lg:block">
                    <span className="text-[0.72rem] uppercase tracking-[0.22em] text-muted/58 lg:hidden">Coverage</span>
                    <p>{row.coverage}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
