import Link from "next/link";

import { AppNav } from "@/components/layout/app-nav";
import { LogoLockup } from "@/components/brand/logo";
import { WalletCard } from "@/components/layout/wallet-card";
import { NetworkIndicator } from "@/components/app/network-indicator";
import { WorkspaceFeedbackProviders } from "@/components/providers/app-providers";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen text-ink">
      <div className="mx-auto grid min-h-screen max-w-[2020px] gap-4 px-3 py-3 xl:grid-cols-[274px_minmax(0,1fr)] xl:px-4 xl:py-4 2xl:max-w-[2140px] 2xl:gap-4">
        <aside className="relative overflow-hidden rounded-[32px] border border-line/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.038),rgba(255,255,255,0.012))] p-5 shadow-shell backdrop-blur-sm xl:p-5">
          <div className="absolute inset-x-0 top-0 h-28 bg-[radial-gradient(circle_at_top,rgba(97,128,185,0.13),transparent_72%)]" />
          <div className="relative flex min-h-full flex-col">
            <Link className="block border-b border-line/8 pb-5" href="/" prefetch={false}>
              <LogoLockup />
            </Link>
            <div className="mt-5 flex-1 space-y-5">
              <AppNav />
              <WalletCard />
            </div>
          </div>
        </aside>

        <main className="min-w-0 rounded-[32px] border border-line/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.012))] p-5 shadow-shell backdrop-blur-sm xl:p-6 2xl:p-7">
          <div className="mb-6 flex flex-col gap-5 border-b border-line/8 pb-6 xl:flex-row xl:items-end xl:justify-between">
            <div>
              <h1 className="max-w-[17ch] font-display text-[2.05rem] font-bold leading-[1.01] tracking-[-0.06em] text-ink xl:text-[2.65rem] 2xl:max-w-[19ch] 2xl:text-[2.95rem]">
                Stablecoin treasury operations with explicit execution state.
              </h1>
            </div>
            <NetworkIndicator />
          </div>
          <div className="mb-6 grid gap-4 rounded-[28px] border border-line/8 bg-white/[0.025] px-5 py-5 xl:grid-cols-[1.18fr_0.62fr_0.56fr]">
            <div>
              <p className="text-[0.72rem] uppercase tracking-[0.24em] text-muted/64">Environment</p>
              <p className="mt-3 max-w-[58ch] text-sm leading-7 text-muted/90">
                Liquira runs against Arc Testnet and keeps bridge, send, and treasury visibility in one controlled workspace while the swap surface stays visible in review.
              </p>
            </div>
            <div className="rounded-[22px] border border-line/8 bg-white/[0.022] px-4 py-4">
              <p className="text-[0.72rem] uppercase tracking-[0.22em] text-muted/62">Navigation</p>
              <p className="mt-3 text-sm leading-7 text-muted/84">
                Movement routes stay warm after the first workspace load so the core pages feel faster to navigate.
              </p>
            </div>
            <div className="rounded-[22px] border border-line/8 bg-white/[0.022] px-4 py-4">
              <p className="text-[0.72rem] uppercase tracking-[0.22em] text-muted/62">Visibility</p>
              <p className="mt-3 text-sm leading-7 text-muted/82">
                Execution state stays visible in the workspace so submitted, confirmed, and review-needed outcomes do not disappear into toasts alone.
              </p>
            </div>
          </div>
          <WorkspaceFeedbackProviders>{children}</WorkspaceFeedbackProviders>
        </main>
      </div>
    </div>
  );
}
