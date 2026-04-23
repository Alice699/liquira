import { ARC_ENVIRONMENT, LIQUIRA_CONFIG } from "@/lib/arc/config";

const rows = [
  ["App", LIQUIRA_CONFIG.appName],
  ["Environment", LIQUIRA_CONFIG.envName],
  ["Arc RPC", ARC_ENVIRONMENT.rpcUrl],
  ["Arc WebSocket", ARC_ENVIRONMENT.websocketUrl],
  ["Arc Explorer", ARC_ENVIRONMENT.explorerUrl],
  ["Chain ID", ARC_ENVIRONMENT.chainId.toString()],
  ["Native gas token", "USDC"],
  ["Bridge status", "Live on Arc Testnet"],
  ["Send status", "Live on Arc Testnet"],
  ["Swap status", "Visible in workspace, execution pending"],
];

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <section>
        <h2 className="max-w-2xl font-display text-[2.35rem] font-bold tracking-[-0.05em] text-ink">
          Environment and implementation scope
        </h2>
        <p className="mt-4 max-w-[64ch] text-sm leading-7 text-muted/88">
          This page records the active Arc environment, the current App Kit execution surface, and the treasury capabilities that are not yet part of the live product.
        </p>
      </section>

      <div className="overflow-hidden rounded-[30px] border border-line/8 bg-white/[0.03]">
        <div className="grid grid-cols-[220px_1fr] gap-3 border-b border-line/8 px-5 py-4 text-[0.72rem] uppercase tracking-[0.22em] text-muted/62">
          <span>Key</span>
          <span>Value</span>
        </div>
        <div className="divide-y divide-line/8">
          {rows.map(([label, value]) => (
            <div key={label} className="grid grid-cols-[220px_1fr] gap-3 px-5 py-4 text-sm text-muted/86">
              <span className="font-medium text-ink">{label}</span>
              <span>{value}</span>
            </div>
          ))}
        </div>
      </div>

      <section className="grid gap-4 lg:grid-cols-3">
        {[
          {
            title: "Verified in the product",
            body: "Arc Testnet is the active environment, and the current release has live bridge and send flows with durable activity visibility.",
          },
          {
            title: "Current implementation",
            body: "Liquira keeps movement flows, wallet state, and transaction follow-through in one workspace while leaving unsupported surfaces clearly marked instead of implying full availability.",
          },
          {
            title: "Still outside this release",
            body: "Live Arc swap execution, production treasury indexing, policy controls, approvals, and automated reconciliation layers remain outside the current release.",
          },
        ].map((card) => (
          <article key={card.title} className="rounded-[28px] border border-line/8 bg-white/[0.03] p-6">
            <p className="text-[0.72rem] uppercase tracking-[0.24em] text-muted/62">{card.title}</p>
            <p className="mt-4 text-sm leading-7 text-muted/86">{card.body}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
