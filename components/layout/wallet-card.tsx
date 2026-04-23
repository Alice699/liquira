"use client";

import { WalletSelectorDialog } from "@/components/layout/wallet-selector-dialog";
import { useWallet } from "@/components/providers/wallet-provider";

export function WalletCard() {
  const {
    availableWallets,
    closeWalletSelector,
    connect,
    disconnect,
    isWalletSelectorOpen,
    openWalletSelector,
    selectedWalletId,
    selectedWalletLabel,
    shortAddress,
    status,
  } = useWallet();

  return (
    <>
      <div className="rounded-[24px] border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.034),rgba(255,255,255,0.018))] p-4">
        <div className="flex flex-col gap-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[0.72rem] uppercase tracking-[0.24em] text-muted/64">Wallet</p>
              <p className="mt-3 truncate font-display text-[1.45rem] font-bold tracking-[-0.045em] text-ink">
                {selectedWalletLabel ?? "Choose a wallet"}
              </p>
            </div>
            <div className="shrink-0 rounded-full border border-line/10 bg-white/[0.045] px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.2em] text-muted/78">
              {status === "connected" ? "Connected" : status === "unavailable" ? "Unavailable" : "Idle"}
            </div>
          </div>

          <p className="text-sm leading-6 text-muted/84">
            {status === "connected" && shortAddress
              ? `${shortAddress} via ${selectedWalletLabel ?? "browser wallet"}`
              : selectedWalletLabel
                ? `${selectedWalletLabel} selected. Connect to continue.`
                : "Choose a browser wallet to continue."}
          </p>
        </div>
        <div className="mt-5 grid gap-2.5 border-t border-line/8 pt-4">
          <button
            className="w-full rounded-full bg-ink px-4 py-3 text-sm font-semibold text-surface transition hover:bg-ink/92"
            onClick={() => {
              if (status === "connected") {
                void connect(selectedWalletId ?? undefined);
                return;
              }

              if (!selectedWalletLabel && availableWallets.length > 1) {
                openWalletSelector();
                return;
              }

              if (!selectedWalletLabel && availableWallets.length === 0) {
                openWalletSelector();
                return;
              }

              void connect(selectedWalletId ?? undefined);
            }}
            type="button"
          >
            {status === "connected" ? "Refresh connection" : "Connect wallet"}
          </button>
          <button
            className="w-full rounded-full border border-line/10 px-4 py-3 text-sm font-medium text-ink transition hover:border-line/20 hover:bg-white/[0.05]"
            onClick={openWalletSelector}
            type="button"
          >
            {selectedWalletLabel ? "Change wallet" : "Choose wallet"}
          </button>
          {status === "connected" ? (
            <button
              className="w-full rounded-full border border-line/10 px-4 py-3 text-sm font-medium text-muted/92 transition hover:border-line/20 hover:bg-white/[0.04] hover:text-ink"
              onClick={disconnect}
              type="button"
            >
              Disconnect wallet
            </button>
          ) : null}
        </div>
      </div>
      <WalletSelectorDialog
        isOpen={isWalletSelectorOpen}
        onClose={closeWalletSelector}
        onSelect={(walletId) => void connect(walletId)}
        selectedWalletId={selectedWalletId}
        wallets={availableWallets}
      />
    </>
  );
}
