export const TREASURY_SUMMARY = [
  {
    label: "Settlement runway",
    value: "$4.8M",
    detail: "Preview treasury posture until broader multi-chain visibility is wired into the product.",
  },
  {
    label: "Capital in motion",
    value: "$386K",
    detail: "Combines bridge drafts, send drafts, and visible workflow context in one operating view.",
  },
  {
    label: "Open actions",
    value: "04",
    detail: "Count of transactions still awaiting confirmation or manual review.",
  },
];

export const TREASURY_BALANCE_PREVIEW = [
  {
    chain: "Arc Testnet",
    asset: "USDC",
    balance: "Live when wallet connected",
    status: "Arc Testnet uses USDC as native gas.",
    coverage: "Live balance via public Arc RPC",
  },
  {
    chain: "Ethereum Sepolia",
    asset: "USDC",
    balance: "Unavailable in MVP",
    status: "Cross-chain treasury indexing is still outside the current release.",
    coverage: "Placeholder row",
  },
  {
    chain: "Base Sepolia",
    asset: "USDC",
    balance: "Unavailable in MVP",
    status: "Wallet and balance aggregation remain outside the current release.",
    coverage: "Placeholder row",
  },
];
