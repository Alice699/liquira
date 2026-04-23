import type { TransactionState, TransactionStateMeta } from "@/lib/arc/types";

export const TRANSACTION_STATE_META: Record<TransactionState, TransactionStateMeta> = {
  idle: {
    label: "Idle",
    description: "No transaction has been prepared yet.",
    tone: "neutral",
    iconLabel: "idle",
    toastTitle: null,
    toastDescription: null,
    activityLabel: "Idle",
    recoveryAction: "Review the workflow inputs to begin.",
  },
  editing: {
    label: "Editing",
    description: "Inputs are being prepared and not ready for execution yet.",
    tone: "neutral",
    iconLabel: "editing",
    toastTitle: null,
    toastDescription: null,
    activityLabel: "Draft",
    recoveryAction: "Complete all required fields.",
  },
  validating: {
    label: "Validating",
    description: "Liquira is checking that the request is internally consistent.",
    tone: "info",
    iconLabel: "validation",
    toastTitle: null,
    toastDescription: null,
    activityLabel: "Validating",
    recoveryAction: "Wait for validation to finish or correct highlighted fields.",
  },
  awaiting_wallet_confirmation: {
    label: "Awaiting wallet confirmation",
    description: "The wallet must approve this action before any transaction can be submitted.",
    tone: "info",
    iconLabel: "wallet",
    toastTitle: "Confirm in wallet",
    toastDescription: "Review the request in your wallet. No funds move until you approve it.",
    activityLabel: "Awaiting wallet",
    recoveryAction: "Approve in wallet or cancel the request.",
  },
  submitted: {
    label: "Submitted",
    description: "The transaction was broadcast and now needs chain-level confirmation.",
    tone: "info",
    iconLabel: "submitted",
    toastTitle: "Transfer submitted",
    toastDescription: "The transaction was submitted. Track it in the explorer.",
    activityLabel: "Submitted",
    recoveryAction: "Monitor the explorer reference until confirmation.",
  },
  pending_onchain: {
    label: "Pending onchain",
    description: "The network has accepted the transaction and final confirmation is still pending.",
    tone: "warning",
    iconLabel: "pending",
    toastTitle: null,
    toastDescription: null,
    activityLabel: "Pending",
    recoveryAction: "Wait for chain confirmation.",
  },
  confirmed: {
    label: "Confirmed",
    description: "The requested movement completed successfully.",
    tone: "success",
    iconLabel: "confirmed",
    toastTitle: "Transfer completed",
    toastDescription: "The transaction completed successfully.",
    activityLabel: "Confirmed",
    recoveryAction: "Review balances and the activity log.",
  },
  failed: {
    label: "Failed",
    description: "The request did not complete successfully onchain or before submission completed.",
    tone: "danger",
    iconLabel: "failed",
    toastTitle: "Transfer failed",
    toastDescription: "The request failed. Review the activity item and try again with corrected inputs.",
    activityLabel: "Failed",
    recoveryAction: "Review the failure details and resubmit when ready.",
  },
  rejected_by_user: {
    label: "Rejected by user",
    description: "The wallet request was cancelled before submission. No funds moved.",
    tone: "warning",
    iconLabel: "cancelled",
    toastTitle: "Request cancelled",
    toastDescription: "The wallet request was cancelled. No funds moved.",
    activityLabel: "Cancelled",
    recoveryAction: "Start again when you are ready to approve in wallet.",
  },
  replaced_or_dropped: {
    label: "Replaced or dropped",
    description: "The pending transaction was replaced, sped up, or dropped by the wallet or network.",
    tone: "warning",
    iconLabel: "replaced",
    toastTitle: "Status changed",
    toastDescription: "The pending transaction was replaced or dropped. Review the explorer for the latest status.",
    activityLabel: "Replaced",
    recoveryAction: "Check the explorer or wallet history before retrying.",
  },
  unknown_needs_manual_check: {
    label: "Unknown, needs manual check",
    description: "Liquira cannot confidently determine the final outcome from the available result payload.",
    tone: "warning",
    iconLabel: "manual-check",
    toastTitle: "Status needs review",
    toastDescription: "Manual verification is required. Check the explorer before taking further action.",
    activityLabel: "Needs review",
    recoveryAction: "Open the explorer link and verify the result manually.",
  },
};

export function toneClasses(tone: TransactionStateMeta["tone"]) {
  switch (tone) {
    case "success":
      return "border-success/30 bg-success/10 text-white";
    case "danger":
      return "border-danger/30 bg-danger/10 text-white";
    case "warning":
      return "border-warning/30 bg-warning/10 text-white";
    case "info":
      return "border-accent/30 bg-accent/10 text-white";
    default:
      return "border-white/10 bg-white/5 text-white";
  }
}
