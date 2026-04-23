const [major, minor] = process.versions.node.split(".").map((value) => Number.parseInt(value, 10));

const supported = major >= 20 && major < 24;
const allowUnsupported = process.env.LIQUIRA_ALLOW_UNSUPPORTED_NODE === "1";

if (allowUnsupported) {
  console.warn(`Bypassing Node version guard for verification on ${process.versions.node}.`);
  process.exit(0);
}

if (supported) {
  process.exit(0);
}

console.error("");
console.error("Liquira local runtime check failed.");
console.error(`Detected Node ${process.versions.node}.`);
console.error("This repo is currently stabilized for Node 20.x or 22.x LTS on Windows.");
console.error("Node 24.x has been causing blank pages, spawn EPERM, and unstable Next local runtime behavior here.");
console.error("");
console.error("Recommended fix:");
console.error("1. Switch to Node 22 LTS");
console.error("2. Remove node_modules and reinstall dependencies");
console.error("3. Run `npm run dev:watch` for hot reload, or `npm run dev` for production-like local run");
console.error("");
console.error("Version hint files are included in the repo: .nvmrc and .node-version");
console.error("");
process.exit(1);
