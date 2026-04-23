import { defineChain } from "viem";

export const ARC_TESTNET = defineChain({
  id: 5_042_002,
  name: "Arc Testnet",
  nativeCurrency: {
    decimals: 18,
    name: "USDC",
    symbol: "USDC",
  },
  rpcUrls: {
    default: {
      http: ["https://rpc.testnet.arc.network"],
      webSocket: ["wss://rpc.testnet.arc.network"],
    },
  },
  blockExplorers: {
    default: {
      name: "Arcscan",
      url: "https://testnet.arcscan.app",
    },
  },
  testnet: true,
});

export const ARC_ENVIRONMENT = {
  chainId: ARC_TESTNET.id,
  explorerUrl: ARC_TESTNET.blockExplorers.default.url,
  faucetUrl: "https://faucet.circle.com",
  label: ARC_TESTNET.name,
  rpcUrl: ARC_TESTNET.rpcUrls.default.http[0],
  websocketUrl: ARC_TESTNET.rpcUrls.default.webSocket?.[0] ?? "",
} as const;

export const LIQUIRA_CONFIG = {
  appName: "Liquira",
  companyStatement: "Cross-chain stablecoin treasury and settlement for modern internet businesses.",
  defaultDestinationChain: "Arc_Testnet",
  envName: "Testnet",
} as const;
