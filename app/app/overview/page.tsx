import { ActivityFeed } from "@/components/activity/activity-feed";
import { ReadinessPanel } from "@/components/app/readiness-panel";
import { BalanceTable } from "@/components/treasury/balance-table";
import { TreasuryOverview } from "@/components/treasury/treasury-overview";

export default function OverviewPage() {
  return (
    <div className="grid gap-6 xl:grid-cols-[1.28fr_0.72fr] xl:items-start 2xl:grid-cols-[1.34fr_0.66fr]">
      <div className="space-y-6">
        <TreasuryOverview />
        <BalanceTable />
      </div>
      <div className="space-y-6 xl:sticky xl:top-6">
        <ReadinessPanel compact />
        <ActivityFeed compact limit={4} />
      </div>
    </div>
  );
}
