import Link from "next/link";

const items = [
  {
    title: "Wallet and environment",
    status: "Ready now",
    body: "Arc Testnet network configuration is wired into the workspace, and the browser wallet can be connected for environment awareness and Arc balance visibility.",
  },
  {
    title: "Treasury visibility",
    status: "Available today",
    body: "The overview combines the live Arc wallet balance with treasury posture panels while broader cross-chain indexing remains outside the current product surface.",
  },
  {
    title: "Movement execution",
    status: "Available now",
    body: "Bridge and send are available in the current Arc Testnet release, while swap remains visible in the workspace until its verified execution path is finalized.",
  },
];

export function ReadinessPanel({ compact = false }: { compact?: boolean }) {
  return (
    <section className={compact ? "space-y-4" : "space-y-5"}>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className={`font-display font-bold tracking-[-0.045em] text-ink ${compact ? "text-[1.65rem]" : "text-[2rem]"}`}>
            Live product surface
          </h2>
        </div>
        <Link
          className="inline-flex items-center rounded-full border border-line/10 px-4 py-2 text-sm font-medium text-ink transition hover:border-line/20 hover:bg-white/[0.05]"
          href="/app/settings"
        >
          Details
        </Link>
      </div>

      <div className={`grid gap-4 ${compact ? "xl:grid-cols-1" : "lg:grid-cols-[1.1fr_0.95fr_0.95fr]"}`}>
        {items.map((item) => (
          <article key={item.title} className={`rounded-[28px] border border-line/8 bg-white/[0.03] ${compact ? "p-5" : "p-6"}`}>
            <p className="text-[0.72rem] uppercase tracking-[0.24em] text-muted/62">{item.status}</p>
            <h3 className={`mt-4 font-display font-bold leading-tight tracking-[-0.04em] text-ink ${compact ? "text-[1.3rem]" : "text-[1.55rem]"}`}>
              {item.title}
            </h3>
            <p className={`mt-4 text-sm text-muted/86 ${compact ? "max-w-none leading-6" : "max-w-[34ch] leading-7"}`}>{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
