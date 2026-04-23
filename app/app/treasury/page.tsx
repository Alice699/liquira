import { ActivitySummary } from "@/components/activity/activity-summary";
import { ReadinessPanel } from "@/components/app/readiness-panel";
import { BalanceTable } from "@/components/treasury/balance-table";
import { TreasuryOverview } from "@/components/treasury/treasury-overview";

export default function TreasuryPage() {
  return (
    <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr] xl:items-start 2xl:grid-cols-[1.36fr_0.64fr]">
      <div className="space-y-6">
        <TreasuryOverview />
        <BalanceTable />
      </div>
      <div className="space-y-6 xl:sticky xl:top-6">
        <ReadinessPanel compact />
        <ActivitySummary compact />
      </div>
    </div>
  );
}
