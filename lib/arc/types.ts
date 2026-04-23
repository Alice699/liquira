export type TransactionKind = "bridge" | "swap" | "send";

export type TransactionState =
  | "idle"
  | "editing"
  | "validating"
  | "awaiting_wallet_confirmation"
  | "submitted"
  | "pending_onchain"
  | "confirmed"
  | "failed"
  | "rejected_by_user"
  | "replaced_or_dropped"
  | "unknown_needs_manual_check";

export type StatusTone = "neutral" | "info" | "success" | "warning" | "danger";

export type TransactionStateMeta = {
  label: string;
  description: string;
  tone: StatusTone;
  iconLabel: string;
  toastTitle: string | null;
  toastDescription: string | null;
  activityLabel: string;
  recoveryAction: string;
};

export type ActivityItem = {
  id: string;
  kind: TransactionKind;
  title: string;
  description: string;
  state: TransactionState;
  amount: string;
  assetLabel: string;
  fromChain?: string;
  toChain?: string;
  explorerUrl?: string;
  txHash?: string;
  createdAt: string;
  updatedAt: string;
};

export type ToastPayload = {
  id?: string;
  title: string;
  description: string;
  tone: StatusTone;
  actionHref?: string;
  actionLabel?: string;
};

export type BridgeFormValues = {
  amount: string;
  fromChain: string;
};

export type SwapFormValues = {
  amountIn: string;
  tokenIn: string;
  tokenOut: string;
};

export type SendFormValues = {
  amount: string;
  recipient: string;
  token: string;
};

export type ExecutionResult = {
  explorerUrl?: string;
  txHash?: string;
  raw: unknown;
};
