"use client";

import { ActivityProvider } from "@/components/providers/activity-provider";
import { ToastProvider } from "@/components/providers/toast-provider";
import { WalletProvider } from "@/components/providers/wallet-provider";

export function WalletProviders({ children }: { children: React.ReactNode }) {
  return <WalletProvider>{children}</WalletProvider>;
}

export function WorkspaceFeedbackProviders({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <ActivityProvider>{children}</ActivityProvider>
    </ToastProvider>
  );
}
