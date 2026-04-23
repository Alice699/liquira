import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { LogoLockup } from "@/components/brand/logo";

const valueProps = [
  {
    title: "Treasury visibility",
    body: "Monitor wallet posture, in-flight movement, and settlement references from one operating surface designed for finance teams.",
  },
  {
    title: "Cross-chain movement",
    body: "Bridge USDC into Arc with explicit review, predictable transaction states, and durable explorer-linked follow-through.",
  },
  {
    title: "Controlled execution",
    body: "Bridge liquidity into Arc and send funds with clear recovery paths, visible release boundaries, and durable execution history.",
  },
];

const workflowSteps = [
  "Connect the operating wallet and confirm the active environment.",
  "Review treasury posture before capital moves.",
  "Bridge or send from one reviewed composer while swap scope remains visible in product.",
  "Keep each durable outcome visible in Activity after execution.",
];

export function LandingPage() {
  return (
    <div className="min-h-screen text-ink">
      <div className="mx-auto max-w-[1980px] px-4 py-4 sm:px-6 lg:px-8 2xl:max-w-[2120px] 2xl:px-10">
        <header className="flex flex-col gap-5 rounded-[28px] border border-line/8 bg-white/[0.03] px-5 py-5 shadow-panel backdrop-blur-sm md:flex-row md:items-center md:justify-between">
          <LogoLockup />
          <div className="flex flex-wrap items-center gap-3">
            <Link
              className="rounded-full border border-line/10 px-4 py-2.5 text-sm font-medium text-ink transition hover:border-line/20 hover:bg-white/[0.05]"
              href="/app/settings"
            >
              View architecture
            </Link>
            <Link
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0b1421] transition hover:bg-white/92"
              href="/app/overview"
            >
              Open app
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </header>

        <main className="space-y-6 py-6 lg:space-y-8 lg:py-8 2xl:space-y-9">
          <section className="overflow-hidden rounded-[40px] border border-line/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.042),rgba(255,255,255,0.014))] px-6 py-8 shadow-shell backdrop-blur-sm lg:px-9 lg:py-10 2xl:px-11 2xl:py-11">
            <div className="grid gap-8 xl:grid-cols-[1.18fr_0.82fr] xl:items-end 2xl:gap-10">
              <div className="space-y-7">
                <div className="inline-flex items-center rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-[0.72rem] font-medium uppercase tracking-[0.26em] text-accent">
                  Stablecoin treasury on Arc
                </div>
                <div className="space-y-5">
                  <h1 className="max-w-[12ch] font-display text-[clamp(3.2rem,5.6vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.068em] text-ink">
                    Stablecoin treasury control for teams that move capital across chains.
                  </h1>
                  <p className="max-w-[49rem] text-[1.02rem] leading-8 text-muted/90 2xl:max-w-[54rem]">
                    Liquira gives finance teams one calm operating surface for balances, bridge flows, sends, and settlement visibility on Arc while the swap surface stays visible in review.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0b1421] transition hover:bg-white/92"
                    href="/app/overview"
                  >
                    Open app
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    className="rounded-full border border-line/10 px-5 py-3 text-sm font-medium text-ink transition hover:border-line/20 hover:bg-white/[0.05]"
                    href="/app/settings"
                  >
                    See walkthrough
                  </Link>
                </div>
                <div className="grid gap-4 border-t border-line/8 pt-6 sm:grid-cols-3 2xl:gap-6">
                  <div>
                    <p className="text-[0.72rem] uppercase tracking-[0.24em] text-muted/68">Built for</p>
                    <p className="mt-2 text-sm leading-6 text-muted/92">Operators, treasury managers, crypto-native finance teams.</p>
                  </div>
                  <div>
                    <p className="text-[0.72rem] uppercase tracking-[0.24em] text-muted/68">Core workflows</p>
                    <p className="mt-2 text-sm leading-6 text-muted/92">Bridge, send, treasury visibility, and transaction follow-through.</p>
                  </div>
                  <div className="hidden sm:block" />
                </div>
              </div>

              <div className="rounded-[34px] border border-line/10 bg-[linear-gradient(180deg,rgba(11,18,30,0.78),rgba(7,13,23,0.94))] p-4 shadow-panel 2xl:p-5">
                <div className="rounded-[28px] border border-line/8 bg-[rgba(7,14,24,0.92)] p-5 2xl:p-6">
                  <div className="flex items-start justify-between gap-4 border-b border-line/8 pb-4">
                    <div>
                      <p className="text-[0.72rem] uppercase tracking-[0.24em] text-muted/66">Interface preview</p>
                      <h2 className="mt-3 max-w-sm font-display text-[1.85rem] font-bold leading-tight tracking-[-0.045em] text-ink">
                        One operating surface for treasury movement on Arc.
                      </h2>
                    </div>
                    <div className="rounded-full border border-success/20 bg-success/10 px-3 py-1.5 text-[0.68rem] uppercase tracking-[0.22em] text-success">
                      Testnet ready
                    </div>
                  </div>

                  <div className="mt-5 grid gap-4">
                    <div className="grid gap-4 md:grid-cols-[1.08fr_0.92fr]">
                      <div className="rounded-[24px] border border-line/8 bg-white/[0.025] p-5">
                        <p className="text-[0.72rem] uppercase tracking-[0.22em] text-muted/64">Operating liquidity</p>
                        <p className="mt-5 font-display text-[2.8rem] font-bold tracking-[-0.06em] text-ink">$4.8M</p>
                        <p className="mt-3 max-w-xs text-sm leading-6 text-muted/88">
                          Cross-chain balances and Arc execution sit in one controlled workflow surface.
                        </p>
                      </div>
                      <div className="rounded-[24px] border border-line/8 bg-white/[0.025] p-5">
                        <p className="text-[0.72rem] uppercase tracking-[0.22em] text-muted/64">Environment</p>
                        <p className="mt-5 text-lg font-semibold text-ink">Arc Testnet</p>
                        <p className="mt-3 text-sm leading-6 text-muted/88">
                          Arc Testnet uses USDC as native gas and provides a public explorer for transaction follow-through.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-[24px] border border-line/8 bg-white/[0.025] p-5">
                      <div className="flex flex-col gap-3 border-b border-line/8 pb-4 md:flex-row md:items-center md:justify-between">
                        <div>
                          <p className="text-[0.72rem] uppercase tracking-[0.22em] text-muted/64">Latest workflow</p>
                          <p className="mt-2 text-lg font-semibold text-ink">Bridge into Arc</p>
                        </div>
                        <div className="rounded-full border border-warning/20 bg-warning/10 px-3 py-1.5 text-[0.68rem] uppercase tracking-[0.22em] text-warning">
                          Awaiting wallet
                        </div>
                      </div>

                      <div className="mt-4 grid gap-3 text-sm text-muted/88">
                        {[
                          ["Source chain", "Ethereum Sepolia"],
                          ["Destination", "Arc Testnet"],
                          ["Amount", "25,000.00 USDC"],
                        ].map(([label, value]) => (
                          <div
                            key={label}
                            className="grid grid-cols-[120px_1fr] gap-3 rounded-[18px] border border-line/6 bg-white/[0.025] px-4 py-3"
                          >
                            <span className="text-[0.72rem] uppercase tracking-[0.2em] text-muted/60">{label}</span>
                            <span className="font-medium text-ink">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="grid gap-4 rounded-[34px] border border-line/8 bg-white/[0.02] px-6 py-6 backdrop-blur-sm xl:grid-cols-[1.25fr_1fr_1fr_1fr] 2xl:px-8">
            <div className="max-w-lg">
              <p className="text-[0.72rem] uppercase tracking-[0.24em] text-muted/64">Why teams trust it</p>
              <p className="mt-3 text-sm leading-7 text-muted/88">
                Arc App Kit covers stablecoin workflow primitives, and Arc sample applications already point toward treasury-shaped product patterns.
              </p>
            </div>
            <div className="border-t border-line/8 pt-4 text-sm text-muted/88 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">Stablecoin-native gas model on Arc Testnet.</div>
            <div className="border-t border-line/8 pt-4 text-sm text-muted/88 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">Explorer-linked transaction follow-through instead of transient success states.</div>
            <div className="border-t border-line/8 pt-4 text-sm text-muted/88 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">One workflow surface for live bridge and send operations, with swap scope kept visible in review.</div>
          </section>

          <section className="grid gap-5 xl:grid-cols-[1.22fr_0.78fr] 2xl:gap-6">
            <article className="rounded-[34px] border border-line/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.015))] p-7 shadow-panel">
              <p className="text-[0.72rem] uppercase tracking-[0.24em] text-muted/64">Positioning</p>
              <h2 className="mt-4 max-w-[18ch] font-display text-[2.9rem] font-bold leading-[1.01] tracking-[-0.06em] text-ink">
                Treasury software, not a trading terminal.
              </h2>
              <p className="mt-5 max-w-[60ch] text-[1rem] leading-8 text-muted/92">
                Liquira prioritizes operational clarity over spectacle. Every workflow is designed for teams moving real working capital, not browsing a trading dashboard.
              </p>
            </article>

            <div className="grid gap-5">
              {valueProps.slice(0, 2).map((item) => (
                <article key={item.title} className="rounded-[30px] border border-line/8 bg-white/[0.022] p-6">
                  <p className="text-[0.72rem] uppercase tracking-[0.22em] text-muted/62">Product value</p>
                  <h3 className="mt-4 font-display text-[1.7rem] font-bold leading-tight tracking-[-0.045em] text-ink">{item.title}</h3>
                  <p className="mt-4 max-w-[34ch] text-sm leading-7 text-muted/88">{item.body}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="grid gap-5 xl:grid-cols-[0.88fr_1.12fr] 2xl:gap-6">
            <article className="rounded-[34px] border border-line/8 bg-white/[0.022] p-7">
              <p className="text-[0.72rem] uppercase tracking-[0.24em] text-muted/64">How it works</p>
              <h2 className="mt-4 max-w-xl font-display text-[2.35rem] font-bold leading-[1.03] tracking-[-0.05em] text-ink">
                A transaction flow that stays readable before, during, and after execution.
              </h2>
              <div className="mt-8 space-y-4">
                {workflowSteps.map((step, index) => (
                  <div key={step} className="grid grid-cols-[44px_1fr] gap-4 border-t border-line/8 pt-4 first:border-t-0 first:pt-0">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-line/10 bg-white/[0.04] text-sm font-semibold text-ink">
                      {index + 1}
                    </div>
                    <p className="max-w-[34ch] pt-1 text-sm leading-7 text-muted/90">{step}</p>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-[34px] border border-line/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.016))] p-7">
              <p className="text-[0.72rem] uppercase tracking-[0.24em] text-muted/64">Why Arc</p>
              <h2 className="mt-4 max-w-2xl font-display text-[2.35rem] font-bold leading-[1.03] tracking-[-0.05em] text-ink">
                Built for stablecoin workflows instead of retrofitting them into a generic chain story.
              </h2>
              <div className="mt-8 grid gap-4">
                <div className="grid gap-4 md:grid-cols-[0.94fr_1.06fr]">
                  <div className="rounded-[26px] border border-line/8 bg-white/[0.022] p-5">
                    <ShieldCheck className="h-5 w-5 text-accent" />
                    <p className="mt-4 text-lg font-semibold text-ink">Purpose-built for onchain finance</p>
                    <p className="mt-3 text-sm leading-7 text-muted/88">
                      Arc is positioned around stablecoin-native financial applications rather than general-purpose consumer activity.
                    </p>
                  </div>
                  <div className="rounded-[26px] border border-line/8 bg-white/[0.022] p-5">
                    <p className="text-[0.72rem] uppercase tracking-[0.22em] text-muted/60">App Kit surface</p>
                    <p className="mt-4 text-lg font-semibold text-ink">Bridge and send are live in the current release.</p>
                    <p className="mt-3 text-sm leading-7 text-muted/88">
                      Liquira uses the Arc workflow surface for movement on testnet while keeping unsupported execution paths clearly marked in product.
                    </p>
                  </div>
                </div>
                <div className="rounded-[26px] border border-line/8 bg-white/[0.022] p-5">
                  <p className="text-[0.72rem] uppercase tracking-[0.22em] text-muted/60">Operational clarity</p>
                  <p className="mt-4 max-w-2xl text-lg font-semibold leading-8 text-ink">
                    Every important state is labeled, explained, and recoverable. Wallet rejection, submission, onchain confirmation, and manual review remain distinct.
                  </p>
                </div>
              </div>
            </article>
          </section>

          <section className="grid gap-5 xl:grid-cols-[1.14fr_0.86fr] 2xl:gap-6">
            <article className="rounded-[34px] border border-line/8 bg-white/[0.022] p-7">
              <p className="text-[0.72rem] uppercase tracking-[0.24em] text-muted/64">Product surface</p>
              <h2 className="mt-4 max-w-xl font-display text-[2.25rem] font-bold leading-[1.04] tracking-[-0.05em] text-ink">
                Clear hierarchy for balances, movement, and operational aftermath.
              </h2>
              <div className="mt-8 grid gap-4">
                <div className="grid gap-4 md:grid-cols-[1.12fr_0.88fr]">
                  <div className="rounded-[26px] border border-line/8 bg-white/[0.022] p-5">
                    <p className="text-[0.72rem] uppercase tracking-[0.22em] text-muted/60">Balance posture</p>
                    <p className="mt-5 font-display text-[2.5rem] font-bold tracking-[-0.055em] text-ink">USDC-first treasury</p>
                    <p className="mt-4 max-w-sm text-sm leading-7 text-muted/88">
                      The product system is tuned for stablecoin movement, not speculative trading behavior.
                    </p>
                  </div>
                  <div className="rounded-[26px] border border-line/8 bg-white/[0.022] p-5">
                    <p className="text-[0.72rem] uppercase tracking-[0.22em] text-muted/60">Status language</p>
                    <div className="mt-5 space-y-3 text-sm text-muted/90">
                      {["Confirm in wallet", "Transfer submitted", "Transfer completed", "Status needs review"].map((item) => (
                        <div key={item} className="rounded-[18px] border border-line/8 bg-white/[0.03] px-4 py-3 text-ink">
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>

            <article className="rounded-[34px] border border-line/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.016))] p-7">
              <p className="text-[0.72rem] uppercase tracking-[0.24em] text-muted/64">Get started</p>
              <h2 className="mt-4 max-w-xl font-display text-[2.35rem] font-bold leading-[1.04] tracking-[-0.05em] text-ink">
                Move from scattered stablecoin actions to one controlled operating layer.
              </h2>
              <p className="mt-5 max-w-[34ch] text-sm leading-7 text-muted/88">
                Start on Arc Testnet, validate the wallet environment, and operate bridge and send workflows with durable activity visibility.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0b1421] transition hover:bg-white/92"
                  href="/app/overview"
                >
                  Open app
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  className="rounded-full border border-line/10 px-5 py-3 text-sm font-medium text-ink transition hover:border-line/20 hover:bg-white/[0.05]"
                  href="/app/settings"
                >
                  View architecture
                </Link>
              </div>
              <div className="mt-8 border-t border-line/8 pt-5 text-sm leading-7 text-muted/86">
                {valueProps[2].body}
              </div>
            </article>
          </section>
        </main>
      </div>
    </div>
  );
}
