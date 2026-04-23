"use client";

import { useState } from "react";

import { ReviewSheet } from "@/components/move/review-sheet";
import { StatusPanel } from "@/components/move/status-panel";
import { useActivity } from "@/components/providers/activity-provider";
import { useToasts } from "@/components/providers/toast-provider";
import { useWallet } from "@/components/providers/wallet-provider";
import { classifyExecutionError, executeSend } from "@/lib/arc/app-kit-client";
import { TRANSACTION_STATE_META } from "@/lib/arc/state";
import type { SendFormValues, TransactionState } from "@/lib/arc/types";
import { fieldErrors, sendSchema } from "@/lib/validation";

const inputClassName =
  "mt-2 w-full rounded-2xl border border-line/10 bg-white/[0.03] px-4 py-3 text-ink outline-none transition placeholder:text-muted/45 focus:border-accent/35 focus:bg-white/[0.045]";

export function SendWorkflow() {
  const { createActivity, updateActivity } = useActivity();
  const { pushToast } = useToasts();
  const { isOnArcTestnet, requestArcTestnet, status: walletStatus } = useWallet();
  const [status, setStatus] = useState<TransactionState>("idle");
  const [reviewOpen, setReviewOpen] = useState(false);
  const [values, setValues] = useState<SendFormValues>({
    amount: "",
    recipient: "",
    token: "USDC",
  });
  const [errors, setErrors] = useState<Record<string, string[] | undefined>>({});

  const validate = () => {
    setStatus("validating");
    const result = sendSchema.safeParse(values);
    setErrors(fieldErrors(result));
    setStatus("editing");
    return result.success;
  };

  const handleConfirm = async () => {
    if (walletStatus !== "connected") {
      pushToast({
        title: "Wallet connection required",
        description: "Connect a browser wallet before preparing a send request.",
        tone: "warning",
      });
      return;
    }

    if (!isOnArcTestnet) {
      pushToast({
        title: "Switching to Arc",
        description: "Your wallet needs to be on Arc Testnet before sending funds.",
        tone: "info",
      });
      await requestArcTestnet();
    }

    setReviewOpen(false);
    setStatus("awaiting_wallet_confirmation");
    const activityId = createActivity(
      {
        amount: `${values.amount} ${values.token}`,
        assetLabel: values.token,
        description: `Send ${values.amount} ${values.token} from Arc Testnet to ${values.recipient}.`,
        kind: "send",
        title: "Send from Arc",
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
      const result = await executeSend(values);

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
      updateActivity(activityId, { state: failedState });
      setStatus(failedState);

      pushToast({
        title: TRANSACTION_STATE_META[failedState].toastTitle ?? "Transfer failed",
        description:
          failedState === "rejected_by_user"
            ? "The wallet request was cancelled. No funds moved."
            : "The send request failed. Review the activity item and try again.",
        tone: TRANSACTION_STATE_META[failedState].tone,
      });
    }
  };

  return (
    <div className="space-y-6">
      <section>
        <p className="text-[0.72rem] uppercase tracking-[0.24em] text-muted/64">Send</p>
        <h2 className="mt-3 font-display text-[2.1rem] font-bold tracking-[-0.05em] text-ink xl:text-[2.2rem]">Send funds from Arc</h2>
        <p className="mt-4 max-w-[64ch] text-sm leading-7 text-muted/88">
          Send funds from Arc Testnet with clear review, explicit wallet confirmation, and durable settlement visibility in Activity.
        </p>
      </section>

      <StatusPanel
        compact
        helper="Rejected wallet approvals, failed onchain execution, and submitted explorer references are separated so the send flow reads like treasury software instead of a generic crypto form."
        state={status}
      />

      <section className="grid gap-5 2xl:grid-cols-[1.16fr_0.84fr] 2xl:items-start">
        <div className="rounded-[32px] border border-line/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.018))] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[0.72rem] uppercase tracking-[0.22em] text-muted/62">Composer</p>
              <h3 className="mt-2 font-display text-[1.55rem] font-bold tracking-[-0.035em] text-ink">Settlement transfer</h3>
            </div>
            <span className="rounded-full border border-line/10 px-3 py-2 text-xs uppercase tracking-[0.18em] text-muted/72">
              Arc Testnet
            </span>
          </div>

          <div className="mt-6 space-y-5">
            <label className="block">
              <span className="text-sm text-muted/82">Asset</span>
              <select
                className={inputClassName}
                onChange={(event) => {
                  setValues((current) => ({ ...current, token: event.target.value }));
                  setStatus("editing");
                }}
                value={values.token}
              >
                <option className="bg-[#0b1421]" value="USDC">
                  USDC
                </option>
                <option className="bg-[#0b1421]" value="EURC">
                  EURC
                </option>
              </select>
            </label>

            <label className="block">
              <span className="text-sm text-muted/82">Amount</span>
              <input
                className={inputClassName}
                onChange={(event) => {
                  setValues((current) => ({ ...current, amount: event.target.value }));
                  setStatus("editing");
                }}
                placeholder="25,000.00"
                value={values.amount}
              />
              {errors.amount?.[0] ? <p className="mt-2 text-sm text-danger">{errors.amount[0]}</p> : null}
            </label>

            <label className="block">
              <span className="text-sm text-muted/82">Recipient</span>
              <input
                className={inputClassName}
                onChange={(event) => {
                  setValues((current) => ({ ...current, recipient: event.target.value }));
                  setStatus("editing");
                }}
                placeholder="0x..."
                value={values.recipient}
              />
              {errors.recipient?.[0] ? <p className="mt-2 text-sm text-danger">{errors.recipient[0]}</p> : null}
            </label>

            <button
              className="w-full rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0b1421] transition hover:bg-white/92"
              onClick={() => {
                if (validate()) {
                  setReviewOpen(true);
                }
              }}
              type="button"
            >
              Review transfer
            </button>

            <p className="text-sm leading-6 text-muted/72">
              The send flow is written for treasury movement: validate the recipient first, then keep every material state visible after the wallet request.
            </p>
          </div>
        </div>

        <div className="grid gap-4 xl:grid-cols-2 2xl:sticky 2xl:top-6 2xl:grid-cols-1">
          <div className="rounded-[32px] border border-line/8 bg-white/[0.03] p-5">
            <p className="text-[0.72rem] uppercase tracking-[0.22em] text-muted/62">Flow guardrails</p>
            <div className="mt-4 space-y-3 text-sm leading-6 text-muted/84">
              <p>Send execution stays focused on the primary treasury assets used in this MVP.</p>
              <p>The composer keeps the workflow same-chain and treasury-oriented on Arc Testnet.</p>
              <p>Operational behavior: if the wallet is not on Arc Testnet, Liquira requests a network switch before send execution.</p>
            </div>
          </div>

          <div className="rounded-[32px] border border-line/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.015))] p-5">
            <p className="text-[0.72rem] uppercase tracking-[0.22em] text-muted/62">What stays visible</p>
            <div className="mt-4 grid gap-3 text-sm text-muted/84">
              {[
                ["Transfer review", "Network, asset, amount, and recipient stay visible before the final wallet step."],
                ["Network guardrail", "If the connected wallet is off-network, Liquira asks for Arc Testnet first."],
                ["Operational aftermath", "Success, failure, and status-needs-review states remain durable in Activity."],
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
        actionLabel="Confirm and send"
        isOpen={reviewOpen}
        note="The wallet will request a same-chain transfer on Arc Testnet. Review the recipient and amount carefully before approving."
        onClose={() => setReviewOpen(false)}
        onConfirm={() => void handleConfirm()}
        rows={[
          { label: "Network", value: "Arc Testnet" },
          { label: "Asset", value: values.token },
          { label: "Amount", value: values.amount || "--" },
          { label: "Recipient", value: values.recipient || "--" },
        ]}
        title="Review Arc transfer"
      />
    </div>
  );
}
