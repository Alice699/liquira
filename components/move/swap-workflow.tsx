"use client";

import { useMemo, useState } from "react";

import { ReviewSheet } from "@/components/move/review-sheet";
import { StatusPanel } from "@/components/move/status-panel";
import { useToasts } from "@/components/providers/toast-provider";
import type { SwapFormValues, TransactionState } from "@/lib/arc/types";
import { fieldErrors, swapSchema } from "@/lib/validation";

const inputClassName =
  "mt-2 w-full rounded-2xl border border-line/10 bg-white/[0.03] px-4 py-3 text-ink outline-none transition placeholder:text-muted/45 focus:border-accent/35 focus:bg-white/[0.045]";

const swapOptions = ["USDC", "EURC"] as const;

export function SwapWorkflow() {
  const { pushToast } = useToasts();
  const [status, setStatus] = useState<TransactionState>("idle");
  const [reviewOpen, setReviewOpen] = useState(false);
  const [values, setValues] = useState<SwapFormValues>({
    amountIn: "",
    tokenIn: "USDC",
    tokenOut: "EURC",
  });
  const [errors, setErrors] = useState<Record<string, string[] | undefined>>({});

  const destinationSummary = useMemo(() => `${values.tokenIn} -> ${values.tokenOut}`, [values.tokenIn, values.tokenOut]);

  const validate = () => {
    setStatus("validating");
    const result = swapSchema.safeParse(values);
    setErrors(fieldErrors(result));
    setStatus("editing");
    return result.success;
  };

  const handleConfirm = async () => {
    pushToast({
      title: "Swap stays in review",
      description: "This release keeps the Arc swap surface visible while the verified execution path is finalized.",
      tone: "info",
    });
    setReviewOpen(false);
    setStatus("editing");
  };

  return (
    <div className="space-y-6">
      <section>
        <p className="text-[0.72rem] uppercase tracking-[0.24em] text-muted/64">Swap</p>
        <h2 className="mt-3 font-display text-[2.1rem] font-bold tracking-[-0.05em] text-ink xl:text-[2.2rem]">Swap surface on Arc</h2>
        <p className="mt-4 max-w-[64ch] text-sm leading-7 text-muted/88">
          Liquira keeps the Arc swap flow visible in the product so teams can review supported scope, composer shape, and release boundaries before execution opens.
        </p>
      </section>

      <StatusPanel
        compact
        helper="Bridge and send are available in the current testnet release. The swap surface remains visible for product review while the verified execution path is finalized."
        state={status}
      />

      <section className="grid gap-5 2xl:grid-cols-[1.16fr_0.84fr] 2xl:items-start">
        <div className="rounded-[32px] border border-line/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.018))] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[0.72rem] uppercase tracking-[0.22em] text-muted/62">Composer</p>
              <h3 className="mt-2 font-display text-[1.55rem] font-bold tracking-[-0.035em] text-ink">Arc same-chain swap</h3>
            </div>
            <span className="rounded-full border border-line/10 px-3 py-2 text-xs uppercase tracking-[0.18em] text-muted/72">
              Scope review
            </span>
          </div>

          <div className="mt-6 space-y-5">
            <label className="block">
              <span className="text-sm text-muted/82">Token in</span>
              <select
                className={inputClassName}
                onChange={(event) => {
                  setValues((current) => ({ ...current, tokenIn: event.target.value }));
                  setStatus("editing");
                }}
                value={values.tokenIn}
              >
                {swapOptions.map((option) => (
                  <option key={option} className="bg-[#0b1421]" value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="text-sm text-muted/82">Token out</span>
              <select
                className={inputClassName}
                onChange={(event) => {
                  setValues((current) => ({ ...current, tokenOut: event.target.value }));
                  setStatus("editing");
                }}
                value={values.tokenOut}
              >
                {swapOptions.map((option) => (
                  <option key={option} className="bg-[#0b1421]" value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.tokenOut?.[0] ? <p className="mt-2 text-sm text-danger">{errors.tokenOut[0]}</p> : null}
            </label>

            <label className="block">
              <span className="text-sm text-muted/82">Amount in</span>
              <input
                className={inputClassName}
                onChange={(event) => {
                  setValues((current) => ({ ...current, amountIn: event.target.value }));
                  setStatus("editing");
                }}
                placeholder="1,500.00"
                value={values.amountIn}
              />
              {errors.amountIn?.[0] ? <p className="mt-2 text-sm text-danger">{errors.amountIn[0]}</p> : null}
            </label>

            <button
              className="w-full rounded-full border border-line/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-ink transition hover:border-line/18 hover:bg-white/[0.06]"
              onClick={() => {
                if (validate()) {
                  setReviewOpen(true);
                }
              }}
              type="button"
            >
              Review swap scope
            </button>

            <p className="text-sm leading-6 text-muted/72">
              This surface stays intentionally narrow: same-chain, documented pairs, explicit review, and a visible release boundary before execution opens.
            </p>
          </div>
        </div>

        <div className="grid gap-4 xl:grid-cols-2 2xl:sticky 2xl:top-6 2xl:grid-cols-1">
          <div className="rounded-[32px] border border-line/8 bg-white/[0.03] p-5">
            <p className="text-[0.72rem] uppercase tracking-[0.22em] text-muted/62">Flow guardrails</p>
            <div className="mt-4 space-y-3 text-sm leading-6 text-muted/84">
              <p>Scope stays limited to the documented Arc Testnet pair.</p>
              <p>Live execution remains gated until the verified integration path is ready for release.</p>
              <p>No wallet request is opened from this page in the current release.</p>
              <p>{destinationSummary}</p>
            </div>
          </div>

          <div className="rounded-[32px] border border-line/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.015))] p-5">
            <p className="text-[0.72rem] uppercase tracking-[0.22em] text-muted/62">What stays visible</p>
            <div className="mt-4 grid gap-3 text-sm text-muted/84">
              {[
                ["Documented pairing", "The composer stays limited to the Arc Testnet pair confirmed in the official docs."],
                ["Release boundary", "The workflow remains visible so teams can review the shape of the swap surface before execution is enabled."],
                ["Clear status language", "The page distinguishes between supported scope and live execution instead of implying that every surface is already open."],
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
        actionLabel="Acknowledge scope"
        isOpen={reviewOpen}
        note="The swap surface remains visible for product review, but the wallet execution path is not opened in the current release."
        onClose={() => setReviewOpen(false)}
        onConfirm={() => void handleConfirm()}
        rows={[
          { label: "Network", value: "Arc Testnet" },
          { label: "Token in", value: values.tokenIn },
          { label: "Token out", value: values.tokenOut },
          { label: "Amount in", value: values.amountIn || "--" },
        ]}
        title="Review swap scope"
      />
    </div>
  );
}
