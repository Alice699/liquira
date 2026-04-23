"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPublicClient, formatUnits, http } from "viem";

import { ARC_ENVIRONMENT, ARC_TESTNET } from "@/lib/arc/config";
import { findInjectedWallet, detectInjectedWallets } from "@/lib/wallet/detect";
import { setActiveWalletProvider } from "@/lib/wallet/provider-store";
import type { DiscoveredWallet, WalletStatus } from "@/lib/wallet/types";
import { truncateAddress } from "@/lib/utils";

type RequestableChain = {
  blockExplorerUrl: string;
  chainId: number;
  chainName: string;
  nativeCurrency: {
    decimals: number;
    name: string;
    symbol: string;
  };
  rpcUrl: string;
};

type WalletContextValue = {
  address: string | null;
  arcBalance: string | null;
  availableWallets: DiscoveredWallet[];
  chainId: number | null;
  closeWalletSelector: () => void;
  connect: (walletId?: string) => Promise<void>;
  disconnect: () => void;
  isOnArcTestnet: boolean;
  isWalletSelectorOpen: boolean;
  networkLabel: string;
  openWalletSelector: () => void;
  refresh: (force?: boolean) => Promise<void>;
  requestArcTestnet: () => Promise<void>;
  requestChain: (chain: RequestableChain) => Promise<void>;
  selectedWalletId: string | null;
  selectedWalletLabel: string | null;
  shortAddress: string | null;
  status: WalletStatus;
};

const DISCONNECT_KEY = "liquira.wallet.disconnected";
const SELECTED_WALLET_KEY = "liquira.wallet.selected";
const WalletContext = createContext<WalletContextValue | null>(null);
const arcClient = createPublicClient({
  chain: ARC_TESTNET,
  transport: http(ARC_ENVIRONMENT.rpcUrl),
});

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [address, setAddress] = useState<string | null>(null);
  const [arcBalance, setArcBalance] = useState<string | null>(null);
  const [availableWallets, setAvailableWallets] = useState<DiscoveredWallet[]>([]);
  const [chainId, setChainId] = useState<number | null>(null);
  const [isDisconnectedByUser, setIsDisconnectedByUser] = useState(false);
  const [isWalletSelectorOpen, setIsWalletSelectorOpen] = useState(false);
  const [selectedWalletId, setSelectedWalletId] = useState<string | null>(null);
  const [status, setStatus] = useState<WalletStatus>("loading");
  const refreshSequence = useRef(0);

  const applyDisconnectedState = useCallback(() => {
    setAddress(null);
    setArcBalance(null);
    setChainId(null);
    setStatus("disconnected");
  }, []);

  const syncWalletInventory = useCallback(
    (preferredWalletId?: string | null) => {
      const wallets = detectInjectedWallets();
      setAvailableWallets(wallets);

      if (wallets.length === 0) {
        setSelectedWalletId(null);
        setActiveWalletProvider(null);
        return null;
      }

      const storedWalletId =
        preferredWalletId === undefined
          ? window.localStorage.getItem(SELECTED_WALLET_KEY)
          : preferredWalletId;

      const selectedWallet =
        findInjectedWallet(wallets, storedWalletId) ??
        findInjectedWallet(wallets, selectedWalletId) ??
        wallets[0];

      setSelectedWalletId(selectedWallet.id);
      window.localStorage.setItem(SELECTED_WALLET_KEY, selectedWallet.id);
      setActiveWalletProvider(selectedWallet.provider);

      return selectedWallet;
    },
    [selectedWalletId],
  );

  const loadArcBalance = useCallback(async (nextAddress: string, sequence: number) => {
    try {
      const balance = await arcClient.getBalance({ address: nextAddress as `0x${string}` });

      if (refreshSequence.current !== sequence) {
        return;
      }

      setArcBalance(formatUnits(balance, 18));
    } catch {
      if (refreshSequence.current === sequence) {
        setArcBalance(null);
      }
    }
  }, []);

  const refresh = useCallback(
    async (force = false) => {
      const sequence = refreshSequence.current + 1;
      refreshSequence.current = sequence;

      const selectedWallet = syncWalletInventory();
      if (!selectedWallet) {
        setStatus("unavailable");
        setAddress(null);
        setChainId(null);
        setArcBalance(null);
        return;
      }

      const shouldSkip = !force && (isDisconnectedByUser || window.sessionStorage.getItem(DISCONNECT_KEY) === "true");
      if (shouldSkip) {
        applyDisconnectedState();
        return;
      }

      try {
        const [accounts, hexChainId] = await Promise.all([
          selectedWallet.provider.request({ method: "eth_accounts" }),
          selectedWallet.provider.request({ method: "eth_chainId" }),
        ]);

        const nextAddress =
          Array.isArray(accounts) && typeof accounts[0] === "string" ? accounts[0] : null;
        const nextChainId = typeof hexChainId === "string" ? Number.parseInt(hexChainId, 16) : null;

        setAddress(nextAddress);
        setChainId(nextChainId);
        setStatus(nextAddress ? "connected" : "disconnected");

        if (nextAddress) {
          setArcBalance(null);
          void loadArcBalance(nextAddress, sequence);
        } else {
          setArcBalance(null);
        }
      } catch {
        applyDisconnectedState();
      }
    },
    [applyDisconnectedState, isDisconnectedByUser, loadArcBalance, syncWalletInventory],
  );

  useEffect(() => {
    const disconnected = window.sessionStorage.getItem(DISCONNECT_KEY) === "true";
    setIsDisconnectedByUser(disconnected);

    const selectedWallet = syncWalletInventory();
    if (selectedWallet) {
      void refresh(disconnected ? false : true);
    } else {
      setStatus("unavailable");
    }
  }, [refresh, syncWalletInventory]);

  useEffect(() => {
    const selectedWallet = findInjectedWallet(availableWallets, selectedWalletId);
    const provider = selectedWallet?.provider;

    if (!provider) {
      return;
    }

    const handleAccountsChanged = (accounts: unknown) => {
      if (Array.isArray(accounts) && accounts.length === 0) {
        window.sessionStorage.setItem(DISCONNECT_KEY, "true");
        setIsDisconnectedByUser(true);
        applyDisconnectedState();
        return;
      }

      window.sessionStorage.removeItem(DISCONNECT_KEY);
      setIsDisconnectedByUser(false);
      void refresh(true);
    };

    const handleChainChanged = () => {
      void refresh(true);
    };

    provider.on?.("accountsChanged", handleAccountsChanged);
    provider.on?.("chainChanged", handleChainChanged);

    return () => {
      provider.removeListener?.("accountsChanged", handleAccountsChanged);
      provider.removeListener?.("chainChanged", handleChainChanged);
    };
  }, [applyDisconnectedState, availableWallets, refresh, selectedWalletId]);

  const connect = useCallback(
    async (walletId?: string) => {
      const selectedWallet = syncWalletInventory(walletId);

      if (!selectedWallet) {
        setStatus("unavailable");
        setIsWalletSelectorOpen(true);
        return;
      }

      window.sessionStorage.removeItem(DISCONNECT_KEY);
      setIsDisconnectedByUser(false);
      setSelectedWalletId(selectedWallet.id);
      setActiveWalletProvider(selectedWallet.provider);

      await selectedWallet.provider.request({ method: "eth_requestAccounts" });
      setIsWalletSelectorOpen(false);
      await refresh(true);
    },
    [refresh, syncWalletInventory],
  );

  const disconnect = useCallback(() => {
    window.sessionStorage.setItem(DISCONNECT_KEY, "true");
    setIsDisconnectedByUser(true);
    applyDisconnectedState();
  }, [applyDisconnectedState]);

  const requestChain = useCallback(
    async (chain: RequestableChain) => {
      const selectedWallet = syncWalletInventory();
      if (!selectedWallet) {
        return;
      }

      try {
        await selectedWallet.provider.request({
          method: "wallet_switchEthereumChain",
          params: [{ chainId: `0x${chain.chainId.toString(16)}` }],
        });
      } catch {
        await selectedWallet.provider.request({
          method: "wallet_addEthereumChain",
          params: [
            {
              chainId: `0x${chain.chainId.toString(16)}`,
              chainName: chain.chainName,
              nativeCurrency: chain.nativeCurrency,
              rpcUrls: [chain.rpcUrl],
              blockExplorerUrls: [chain.blockExplorerUrl],
            },
          ],
        });
      }

      await refresh(true);
    },
    [refresh, syncWalletInventory],
  );

  const requestArcTestnet = useCallback(async () => {
    await requestChain({
      blockExplorerUrl: ARC_ENVIRONMENT.explorerUrl,
      chainId: ARC_ENVIRONMENT.chainId,
      chainName: ARC_ENVIRONMENT.label,
      nativeCurrency: { name: "USDC", symbol: "USDC", decimals: 18 },
      rpcUrl: ARC_ENVIRONMENT.rpcUrl,
    });
  }, [requestChain]);

  const selectedWallet = findInjectedWallet(availableWallets, selectedWalletId);

  const value = useMemo<WalletContextValue>(
    () => ({
      address,
      arcBalance,
      availableWallets,
      chainId,
      closeWalletSelector: () => setIsWalletSelectorOpen(false),
      connect,
      disconnect,
      isOnArcTestnet: chainId === ARC_ENVIRONMENT.chainId,
      isWalletSelectorOpen,
      networkLabel:
        chainId === null
          ? "No network"
          : chainId === ARC_ENVIRONMENT.chainId
            ? ARC_ENVIRONMENT.label
            : `Chain ${chainId}`,
      openWalletSelector: () => setIsWalletSelectorOpen(true),
      refresh,
      requestArcTestnet,
      requestChain,
      selectedWalletId,
      selectedWalletLabel: selectedWallet?.label ?? null,
      shortAddress: address ? truncateAddress(address) : null,
      status,
    }),
    [
      address,
      arcBalance,
      availableWallets,
      chainId,
      connect,
      disconnect,
      isWalletSelectorOpen,
      refresh,
      requestArcTestnet,
      requestChain,
      selectedWallet,
      selectedWalletId,
      status,
    ],
  );

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
}

export function useWallet() {
  const context = useContext(WalletContext);

  if (!context) {
    throw new Error("useWallet must be used inside WalletProvider");
  }

  return context;
}
