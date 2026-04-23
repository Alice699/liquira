import type { InjectedWalletProvider } from "@/lib/wallet/types";

let activeWalletProvider: InjectedWalletProvider | null = null;

export function getActiveWalletProvider() {
  if (activeWalletProvider) {
    return activeWalletProvider;
  }

  if (typeof window !== "undefined" && window.ethereum) {
    return window.ethereum;
  }

  return null;
}

export function setActiveWalletProvider(provider: InjectedWalletProvider | null) {
  activeWalletProvider = provider;
}
