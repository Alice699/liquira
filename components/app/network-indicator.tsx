"use client";

import { CircleAlert, CircleCheck, WifiOff } from "lucide-react";

import { useWallet } from "@/components/providers/wallet-provider";
import { ARC_ENVIRONMENT } from "@/lib/arc/config";
import { cn, formatUsdAmount } from "@/lib/utils";

export function NetworkIndicator() {
  const { arcBalance, isOnArcTestnet, networkLabel, requestArcTestnet, shortAddress, status } = useWallet();

  const Icon = status === "unavailable" ? WifiOff : isOnArcTestnet ? CircleCheck : CircleAlert;

  return (
    <div
      className={cn(
        "flex items-center gap-4 rounded-[22px] border px-4 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]",
        isOnArcTestnet ? "border-success/18 bg-success/10" : "border-warning/18 bg-warning/10",
      )}
    >
      <div className="flex items-center gap-3">
        <div
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-full border",
            isOnArcTestnet ? "border-success/26 bg-success/12 text-success" : "border-warning/26 bg-warning/12 text-warning",
          )}
        >
          <Icon className="h-4 w-4" />
        </div>
        <div>
          <p className="text-[0.7rem] uppercase tracking-[0.24em] text-muted/66">Environment</p>
          <p className="mt-1 text-sm font-semibold text-ink">{networkLabel}</p>
          <p className="mt-1 text-xs text-muted/82">
            {shortAddress ? `${shortAddress} | Arc balance ${formatUsdAmount(arcBalance ?? 0)}` : "Ready on Arc Testnet"}
          </p>
        </div>
      </div>
      {!isOnArcTestnet && status === "connected" ? (
        <button
          className="rounded-full border border-line/10 px-3 py-2 text-xs font-semibold text-ink transition hover:border-line/20 hover:bg-white/[0.05]"
          onClick={() => void requestArcTestnet()}
          type="button"
        >
          Switch to Arc Testnet
        </button>
      ) : null}
    </div>
  );
}
