import type { ExecutionResult, TransactionState } from "@/lib/arc/types";
import { getActiveWalletProvider } from "@/lib/wallet/provider-store";

type BridgeChainOption = {
  chain: unknown;
  id: string;
  isTestnet?: boolean;
  label: string;
  type?: string;
};

type RecordLike = Record<string, unknown>;

let adapterModulePromise: Promise<typeof import("@circle-fin/adapter-viem-v2")> | null = null;
let appKitModulePromise: Promise<typeof import("@circle-fin/app-kit")> | null = null;
let supportedBridgeChainsPromise: Promise<BridgeChainOption[]> | null = null;

function isRecord(value: unknown): value is RecordLike {
  return typeof value === "object" && value !== null;
}

function getProvider() {
  const provider = getActiveWalletProvider();

  if (!provider) {
    throw new Error("No active browser wallet provider found.");
  }

  return provider;
}

async function createAdapter() {
  adapterModulePromise ??= import("@circle-fin/adapter-viem-v2");
  const { createViemAdapterFromProvider } = await adapterModulePromise;

  return createViemAdapterFromProvider({
    provider: getProvider(),
  });
}

async function createKit() {
  appKitModulePromise ??= import("@circle-fin/app-kit");
  const { AppKit } = await appKitModulePromise;
  return new AppKit();
}

function extractString(value: unknown) {
  return typeof value === "string" ? value : undefined;
}

function extractExplorerUrl(result: unknown): string | undefined {
  if (!isRecord(result)) {
    return undefined;
  }

  if (typeof result.explorerUrl === "string") {
    return result.explorerUrl;
  }

  if (Array.isArray(result.steps)) {
    for (const step of [...result.steps].reverse()) {
      if (!isRecord(step)) continue;
      if (typeof step.explorerUrl === "string") return step.explorerUrl;
      if (isRecord(step.data) && typeof step.data.explorerUrl === "string") {
        return step.data.explorerUrl;
      }
    }
  }

  return undefined;
}

function extractTxHash(result: unknown): string | undefined {
  if (!isRecord(result)) {
    return undefined;
  }

  if (typeof result.txHash === "string") {
    return result.txHash;
  }

  if (Array.isArray(result.steps)) {
    for (const step of [...result.steps].reverse()) {
      if (!isRecord(step)) continue;
      if (typeof step.txHash === "string") return step.txHash;
      if (isRecord(step.data) && typeof step.data.txHash === "string") {
        return step.data.txHash;
      }
    }
  }

  return undefined;
}

function classifyResolvedState(result: unknown): TransactionState {
  if (!isRecord(result)) {
    return "unknown_needs_manual_check";
  }

  if (typeof result.state === "string") {
    if (result.state === "success") return "confirmed";
    if (result.state === "pending") return "pending_onchain";
    if (result.state === "error") return "failed";
  }

  if (Array.isArray(result.steps)) {
    const stepStates = result.steps
      .map((step) => (isRecord(step) ? extractString(step.state) : undefined))
      .filter(Boolean);

    if (stepStates.length > 0) {
      if (stepStates.some((state) => state === "error")) return "failed";
      if (stepStates.every((state) => state === "success" || state === "noop")) return "confirmed";
      if (stepStates.some((state) => state === "pending")) return "pending_onchain";
    }
  }

  if (typeof result.txHash === "string") {
    return "confirmed";
  }

  return "unknown_needs_manual_check";
}

export async function loadSupportedBridgeChains() {
  supportedBridgeChainsPromise ??= (async () => {
    appKitModulePromise ??= import("@circle-fin/app-kit");
    const [kitModule, kit] = await Promise.all([appKitModulePromise, createKit()]);
    const supported = kit.getSupportedChains("bridge");

    return supported
      .filter((chain) => chain.type === "evm" && chain.isTestnet && chain.chain !== kitModule.Blockchain.Arc_Testnet)
      .map(
        (chain): BridgeChainOption => ({
          chain,
          id: chain.chain,
          isTestnet: chain.isTestnet,
          label: chain.name,
          type: chain.type,
        }),
      );
  })();

  return supportedBridgeChainsPromise;
}

export async function classifyExecutionError(error: unknown): Promise<TransactionState> {
  appKitModulePromise ??= import("@circle-fin/app-kit");
  const { isUserCancellationError } = await appKitModulePromise;

  if (isUserCancellationError(error)) {
    return "rejected_by_user";
  }

  const message =
    error instanceof Error ? error.message.toLowerCase() : String(error).toLowerCase();

  if (message.includes("replaced") || message.includes("dropped")) {
    return "replaced_or_dropped";
  }

  return "failed";
}

export function describeExecutionError(error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  const normalized = message.toLowerCase();

  if (normalized.includes("max fee per gas less than block base fee")) {
    return {
      title: "Network fee too low",
      description: "The wallet fee is below the current network base fee. Reopen the request and use the wallet's recommended gas setting before bridging again.",
    };
  }

  if (normalized.includes("txpool is full")) {
    return {
      title: "Source network is congested",
      description: "The source testnet is refusing new transactions right now. Check for pending wallet transactions and try the bridge again in a few minutes.",
    };
  }

  return {
    title: "Transfer failed",
    description: "The request failed. Review the activity item and try again with corrected inputs.",
  };
}

export async function executeSend(input: {
  amount: string;
  recipient: string;
  token: string;
}) {
  const [adapter, kit] = await Promise.all([createAdapter(), createKit()]);
  const params = {
    from: { adapter, chain: "Arc_Testnet" as const },
    to: input.recipient,
    amount: input.amount,
    token: input.token,
  };

  const estimate = await kit.estimateSend(params);
  const result = await kit.send(params);

  return buildExecutionResult(result, estimate);
}

export async function executeSwap(input: {
  amountIn: string;
  tokenIn: "USDC" | "EURC";
  tokenOut: "USDC" | "EURC";
  kitKey: string;
}) {
  const [adapter, kit] = await Promise.all([createAdapter(), createKit()]);
  const params = {
    from: { adapter, chain: "Arc_Testnet" as const },
    tokenIn: input.tokenIn,
    tokenOut: input.tokenOut,
    amountIn: input.amountIn,
    config: {
      kitKey: input.kitKey,
    },
  };

  const estimate = await kit.estimateSwap(params);
  const result = await kit.swap(params);

  return buildExecutionResult(result, estimate);
}

export async function executeBridge(input: {
  amount: string;
  fromChain: BridgeChainOption["chain"];
}) {
  const [adapter, kit] = await Promise.all([createAdapter(), createKit()]);
  const params = {
    from: { adapter, chain: input.fromChain as never },
    to: { adapter, chain: "Arc_Testnet" as const },
    amount: input.amount,
    token: "USDC" as const,
  };

  const estimate = await kit.estimateBridge(params);
  const result = await kit.bridge(params);

  return buildExecutionResult(result, estimate);
}

function buildExecutionResult(
  result: unknown,
  estimate: unknown,
): ExecutionResult & { estimate: unknown; resolvedState: TransactionState } {
  return {
    estimate,
    explorerUrl: extractExplorerUrl(result),
    txHash: extractTxHash(result),
    raw: result,
    resolvedState: classifyResolvedState(result),
  };
}
