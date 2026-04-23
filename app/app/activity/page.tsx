import { ActivitySummary } from "@/components/activity/activity-summary";
import { ActivityFeed } from "@/components/activity/activity-feed";

export default function ActivityPage() {
  return (
    <div className="grid gap-5 2xl:grid-cols-[1.18fr_0.82fr] 2xl:items-start">
      <ActivityFeed />
      <div className="2xl:sticky 2xl:top-6">
        <ActivitySummary compact />
      </div>
    </div>
  );
}
