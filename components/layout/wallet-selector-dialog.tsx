"use client";

import type { DiscoveredWallet } from "@/lib/wallet/types";
import { cn } from "@/lib/utils";

type WalletSelectorDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (walletId: string) => void;
  selectedWalletId: string | null;
  wallets: DiscoveredWallet[];
};

export function WalletSelectorDialog({
  isOpen,
  onClose,
  onSelect,
  selectedWalletId,
  wallets,
}: WalletSelectorDialogProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="overlay-enter fixed inset-0 z-50 flex items-center justify-center bg-[rgba(4,8,18,0.82)] px-4 backdrop-blur-md">
      <div className="surface-enter w-full max-w-lg rounded-[32px] border border-line/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-6 shadow-panel">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[0.72rem] uppercase tracking-[0.24em] text-muted/64">Wallet selection</p>
            <h2 className="mt-3 font-display text-[2rem] font-bold tracking-[-0.045em] text-ink">Choose an injected wallet</h2>
            <p className="mt-3 max-w-[42ch] text-sm leading-7 text-muted/88">
              Choose which installed browser wallet will connect, switch networks, and sign Arc Testnet requests in the workspace.
            </p>
          </div>
          <button
            className="rounded-full border border-line/10 px-3 py-2 text-sm text-ink transition hover:border-line/20 hover:bg-white/[0.05]"
            onClick={onClose}
            type="button"
          >
            Close
          </button>
        </div>

        <div className="mt-6 grid gap-3">
          {wallets.length > 0 ? (
            wallets.map((wallet) => {
              const active = wallet.id === selectedWalletId;

              return (
                <button
                  key={wallet.id}
                  className={cn(
                    "flex w-full items-center justify-between rounded-[22px] border px-4 py-4 text-left transition",
                    active
                      ? "border-accent/24 bg-accent/10"
                      : "border-line/10 bg-white/[0.03] hover:border-line/20 hover:bg-white/[0.05]",
                  )}
                  onClick={() => onSelect(wallet.id)}
                  type="button"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-[16px] border border-line/10 bg-white/[0.045] text-sm font-semibold text-ink">
                      {wallet.shortLabel}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink">{wallet.label}</p>
                      <p className="mt-1 text-xs text-muted/76">
                        {active ? "Selected provider" : "Use this wallet for connect, switch, and sign"}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs uppercase tracking-[0.18em] text-muted/70">
                    {active ? "Active" : "Choose"}
                  </span>
                </button>
              );
            })
          ) : (
            <div className="rounded-[22px] border border-line/10 bg-white/[0.03] px-4 py-4 text-sm leading-7 text-muted/86">
              No injected EVM wallet was detected in this browser. Install MetaMask, Rabby, or another compatible
              browser wallet first.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
