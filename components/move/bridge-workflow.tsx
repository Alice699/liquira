"use client";

import { useEffect, useState } from "react";

import { ReviewSheet } from "@/components/move/review-sheet";
import { StatusPanel } from "@/components/move/status-panel";
import { useActivity } from "@/components/providers/activity-provider";
import { useToasts } from "@/components/providers/toast-provider";
import { useWallet } from "@/components/providers/wallet-provider";
import { classifyExecutionError, describeExecutionError, executeBridge, loadSupportedBridgeChains } from "@/lib/arc/app-kit-client";
import { TRANSACTION_STATE_META } from "@/lib/arc/state";
import type { TransactionState } from "@/lib/arc/types";
import { bridgeSchema, fieldErrors } from "@/lib/validation";

type BridgeChainOption = Awaited<ReturnType<typeof loadSupportedBridgeChains>>[number];

const inputClassName =
  "mt-2 w-full rounded-2xl border border-line/10 bg-white/[0.03] px-4 py-3 text-ink outline-none transition placeholder:text-muted/45 focus:border-accent/35 focus:bg-white/[0.045]";

export function BridgeWorkflow() {
  const { createActivity, updateActivity } = useActivity();
  const { pushToast } = useToasts();
  const { requestChain, status: walletStatus } = useWallet();
  const [status, setStatus] = useState<TransactionState>("idle");
  const [reviewOpen, setReviewOpen] = useState(false);
  const [chainOptions, setChainOptions] = useState<BridgeChainOption[]>([]);
  const [values, setValues] = useState({
    amount: "",
    fromChain: "",
  });
  const [errors, setErrors] = useState<Record<string, string[] | undefined>>({});

  useEffect(() => {
    void loadSupportedBridgeChains().then((chains) => {
      setChainOptions(chains);
      setValues((current) => ({
        ...current,
        fromChain: current.fromChain || chains[0]?.id || "",
      }));
    });
  }, []);

  const validate = () => {
    setStatus("validating");
    const result = bridgeSchema.safeParse(values);
    setErrors(fieldErrors(result));
    setStatus("editing");
    return result.success;
  };

  const handleConfirm = async () => {
    if (walletStatus !== "connected") {
      pushToast({
        title: "Wallet connection required",
        description: "Connect a browser wallet before preparing a bridge request.",
        tone: "warning",
      });
      return;
    }

    const selectedChain = chainOptions.find((item) => item.id === values.fromChain);
    if (!selectedChain) {
      pushToast({
        title: "Source chain unavailable",
        description: "Pick a supported EVM testnet source chain before bridging.",
        tone: "warning",
      });
      return;
    }

    const chainRecord = selectedChain.chain as {
      chainId?: number;
      explorerUrl?: string;
      nativeCurrency?: { decimals: number; name: string; symbol: string };
      rpcEndpoints?: readonly string[];
    };

    if (typeof chainRecord.chainId === "number" && chainRecord.rpcEndpoints?.[0] && chainRecord.explorerUrl) {
      await requestChain({
        blockExplorerUrl: chainRecord.explorerUrl.replace("/{hash}", ""),
        chainId: chainRecord.chainId,
        chainName: selectedChain.label,
        nativeCurrency: chainRecord.nativeCurrency ?? { name: "Token", symbol: "TOKEN", decimals: 18 },
        rpcUrl: chainRecord.rpcEndpoints[0],
      });
    }

    setReviewOpen(false);
    setStatus("awaiting_wallet_confirmation");
    const activityId = createActivity(
      {
        amount: `${values.amount} USDC`,
        assetLabel: "USDC",
        description: `Bridge ${values.amount} USDC from ${selectedChain.label} into Arc Testnet.`,
        fromChain: selectedChain.label,
        kind: "bridge",
        title: "Bridge into Arc",
        toChain: "Arc Testnet",
      },
      "awaiting_wallet_confirmation",
    );

    const walletMeta = TRANSACTION_STATE_META.awaiting_wallet_confirmation;
    pushToast({
      title: walletMeta.toastTitle ?? "Confirm in wallet",
      description: walletMeta.toastDescription ?? walletMeta.description,
      tone: walletMeta.tone,
    });

    try {
      const result = await executeBridge({
        amount: values.amount,
        fromChain: selectedChain.chain,
      });

      if (result.txHash || result.explorerUrl) {
        updateActivity(activityId, {
          explorerUrl: result.explorerUrl,
          state: "submitted",
          txHash: result.txHash,
        });

        const submittedMeta = TRANSACTION_STATE_META.submitted;
        pushToast({
          title: submittedMeta.toastTitle ?? "Transfer submitted",
          description: submittedMeta.toastDescription ?? submittedMeta.description,
          tone: submittedMeta.tone,
          actionHref: result.explorerUrl,
          actionLabel: result.explorerUrl ? "Open explorer" : undefined,
        });
      }

      updateActivity(activityId, {
        explorerUrl: result.explorerUrl,
        state: result.resolvedState,
        txHash: result.txHash,
      });
      setStatus(result.resolvedState);

      const finalMeta = TRANSACTION_STATE_META[result.resolvedState];
      if (finalMeta.toastTitle) {
        pushToast({
          title: finalMeta.toastTitle,
          description: finalMeta.toastDescription ?? finalMeta.description,
          tone: finalMeta.tone,
          actionHref: result.explorerUrl,
          actionLabel: result.explorerUrl ? "Open explorer" : undefined,
        });
      }
    } catch (error) {
      const failedState = await classifyExecutionError(error);
      const errorCopy = describeExecutionError(error);
      updateActivity(activityId, { state: failedState });
      setStatus(failedState);

      pushToast({
        title: failedState === "rejected_by_user" ? TRANSACTION_STATE_META[failedState].toastTitle ?? "Transfer failed" : errorCopy.title,
        description:
          failedState === "rejected_by_user"
            ? "The wallet request was cancelled. No funds moved."
            : errorCopy.description,
        tone: TRANSACTION_STATE_META[failedState].tone,
      });
    }
  };

  return (
    <div className="space-y-6">
      <section>
        <p className="text-[0.72rem] uppercase tracking-[0.24em] text-muted/64">Bridge</p>
        <h2 className="mt-3 font-display text-[2.1rem] font-bold tracking-[-0.05em] text-ink xl:text-[2.2rem]">Bridge USDC into Arc</h2>
        <p className="mt-4 max-w-[64ch] text-sm leading-7 text-muted/88">
          Move treasury liquidity from supported EVM testnets into Arc with explicit review, visible wallet confirmation, and durable post-submission tracking.
        </p>
      </section>

      <StatusPanel
        compact
        helper="Bridge now executes live through App Kit. The UI keeps source-chain switching, wallet confirmation, submission, confirmation, and manual-review states visible instead of hiding them in transient toasts."
        state={status}
      />

      <section className="grid gap-5 2xl:grid-cols-[1.16fr_0.84fr] 2xl:items-start">
        <div className="rounded-[32px] border border-line/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.018))] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[0.72rem] uppercase tracking-[0.22em] text-muted/62">Composer</p>
              <h3 className="mt-2 font-display text-[1.55rem] font-bold tracking-[-0.035em] text-ink">Bridge into Arc Testnet</h3>
            </div>
            <span className="rounded-full border border-line/10 px-3 py-2 text-xs uppercase tracking-[0.18em] text-muted/72">
              USDC only
            </span>
          </div>

          <div className="mt-6 space-y-5">
            <label className="block">
              <span className="text-sm text-muted/82">Source chain</span>
              <select
                className={inputClassName}
                onChange={(event) => {
                  setValues((current) => ({ ...current, fromChain: event.target.value }));
                  setStatus("editing");
                }}
                value={values.fromChain}
              >
                {chainOptions.map((option) => (
                  <option key={option.id} className="bg-[#0b1421]" value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
              {!chainOptions.length ? <p className="mt-2 text-sm text-muted/70">Loading supported bridge routes...</p> : null}
            </label>

            <label className="block">
              <span className="text-sm text-muted/82">Destination chain</span>
              <input className={inputClassName} disabled value="Arc Testnet" />
            </label>

            <label className="block">
              <span className="text-sm text-muted/82">Amount</span>
              <input
                className={inputClassName}
                onChange={(event) => {
                  setValues((current) => ({ ...current, amount: event.target.value }));
                  setStatus("editing");
                }}
                placeholder="50,000.00"
                value={values.amount}
              />
              {errors.amount?.[0] ? <p className="mt-2 text-sm text-danger">{errors.amount[0]}</p> : null}
            </label>

            <button
              className="w-full rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0b1421] transition hover:bg-white/92 disabled:cursor-not-allowed disabled:bg-white/45"
              disabled={!chainOptions.length}
              onClick={() => {
                if (validate()) {
                  setReviewOpen(true);
                }
              }}
              type="button"
            >
              Review bridge
            </button>

            <p className="text-sm leading-6 text-muted/72">
              Bridge execution stays narrow by design: one reviewed flow, one destination, and a durable record after the wallet step.
            </p>
          </div>
        </div>

        <div className="grid gap-4 xl:grid-cols-2 2xl:sticky 2xl:top-6 2xl:grid-cols-1">
          <div className="rounded-[32px] border border-line/8 bg-white/[0.03] p-5">
            <p className="text-[0.72rem] uppercase tracking-[0.22em] text-muted/62">Flow guardrails</p>
            <div className="mt-4 space-y-3 text-sm leading-6 text-muted/84">
              <p>USDC remains the single bridge asset in this surface.</p>
              <p>The destination stays fixed to Arc Testnet so routing remains clear.</p>
              <p>Supported source chains are filtered into one coherent browser-wallet flow.</p>
            </div>
          </div>

          <div className="rounded-[32px] border border-line/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.015))] p-5">
            <p className="text-[0.72rem] uppercase tracking-[0.22em] text-muted/62">What stays visible</p>
            <div className="mt-4 grid gap-3 text-sm text-muted/84">
              {[
                ["Review first", "Source chain, destination, and amount are surfaced before the wallet prompt."],
                ["Wallet-aware", "If needed, Liquira requests a chain switch before the bridge call starts."],
                ["Durable aftermath", "Submitted and confirmed states remain visible in Activity with explorer references."],
              ].map(([title, copy]) => (
                <div key={title} className="rounded-[22px] border border-line/8 bg-white/[0.022] px-4 py-3.5">
                  <p className="text-sm font-semibold text-ink">{title}</p>
                  <p className="mt-2 leading-6 text-muted/80">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ReviewSheet
        actionLabel="Confirm and bridge"
        isOpen={reviewOpen}
        note="The wallet will request a USDC bridge into Arc Testnet. Liquira may prompt your wallet to switch to the selected source network before execution."
        onClose={() => setReviewOpen(false)}
        onConfirm={() => void handleConfirm()}
        rows={[
          { label: "Source", value: chainOptions.find((item) => item.id === values.fromChain)?.label ?? values.fromChain },
          { label: "Destination", value: "Arc Testnet" },
          { label: "Asset", value: "USDC" },
          { label: "Amount", value: values.amount || "--" },
        ]}
        title="Review Arc bridge"
      />
    </div>
  );
}
