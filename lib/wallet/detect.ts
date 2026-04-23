import type { DiscoveredWallet, InjectedWalletProvider } from "@/lib/wallet/types";

function getWalletLabel(provider: InjectedWalletProvider) {
  if (provider.isRabby) return "Rabby";
  if (provider.isCoinbaseWallet) return "Coinbase Wallet";
  if (provider.isBraveWallet) return "Brave Wallet";
  if (provider.isPhantom) return "Phantom";
  if (provider.isTrust) return "Trust Wallet";
  if (provider.isOkxWallet) return "OKX Wallet";
  if (provider.isFrame) return "Frame";
  if (provider.isTaho) return "Taho";
  if (provider.isBitKeep) return "Bitget Wallet";
  if (provider.isMetaMask) return "MetaMask";

  return "Browser Wallet";
}

function getWalletId(provider: InjectedWalletProvider, index: number) {
  if (provider.isRabby) return "rabby";
  if (provider.isCoinbaseWallet) return "coinbase";
  if (provider.isBraveWallet) return "brave";
  if (provider.isPhantom) return "phantom";
  if (provider.isTrust) return "trust";
  if (provider.isOkxWallet) return "okx";
  if (provider.isFrame) return "frame";
  if (provider.isTaho) return "taho";
  if (provider.isBitKeep) return "bitget";
  if (provider.isMetaMask) return "metamask";

  return `injected-${index + 1}`;
}

function getShortLabel(label: string) {
  return label
    .split(" ")
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();
}

export function detectInjectedWallets(): DiscoveredWallet[] {
  if (typeof window === "undefined") {
    return [];
  }

  const rootProvider = window.ethereum;
  if (!rootProvider) {
    return [];
  }

  const discovered = Array.isArray(rootProvider.providers) && rootProvider.providers.length > 0
    ? rootProvider.providers
    : [rootProvider];

  const seen = new Set<InjectedWalletProvider>();
  const ids = new Map<string, number>();

  return discovered.flatMap((provider, index) => {
    if (seen.has(provider)) {
      return [];
    }

    seen.add(provider);

    const baseId = getWalletId(provider, index);
    const nextCount = (ids.get(baseId) ?? 0) + 1;
    ids.set(baseId, nextCount);

    const label = getWalletLabel(provider);
    const id = nextCount === 1 ? baseId : `${baseId}-${nextCount}`;

    return [
      {
        id,
        label,
        provider,
        shortLabel: getShortLabel(label),
      },
    ];
  });
}

export function findInjectedWallet(wallets: DiscoveredWallet[], walletId: string | null | undefined) {
  if (!walletId) {
    return null;
  }

  return wallets.find((wallet) => wallet.id === walletId) ?? null;
}
