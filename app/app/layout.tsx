import { RouteFrame } from "@/components/app/route-frame";
import { WalletProviders } from "@/components/providers/app-providers";
import { RouteWarmup } from "@/components/app/route-warmup";
import { AppShell } from "@/components/layout/app-shell";

export default function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  return (
    <WalletProviders>
      <RouteWarmup />
      <AppShell>
        <RouteFrame>{children}</RouteFrame>
      </AppShell>
    </WalletProviders>
  );
}
