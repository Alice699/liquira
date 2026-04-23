import type { EIP1193Provider } from "viem";

export type WalletStatus = "loading" | "disconnected" | "connected" | "unavailable";

export type InjectedWalletProvider = EIP1193Provider & {
  icon?: string;
  isBitKeep?: boolean;
  isBraveWallet?: boolean;
  isCoinbaseWallet?: boolean;
  isFrame?: boolean;
  isMetaMask?: boolean;
  isOkxWallet?: boolean;
  isPhantom?: boolean;
  isRabby?: boolean;
  isTaho?: boolean;
  isTrust?: boolean;
  on?: (eventName: string, handler: (...args: unknown[]) => void) => void;
  providers?: InjectedWalletProvider[];
  removeListener?: (eventName: string, handler: (...args: unknown[]) => void) => void;
  request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
};

export type DiscoveredWallet = {
  id: string;
  label: string;
  provider: InjectedWalletProvider;
  shortLabel: string;
};

declare global {
  interface Window {
    ethereum?: InjectedWalletProvider;
  }
}
