// Use the bundled client. Without EVM_PRIVATE_KEY it returns the 402 quote instead of paying.
// Run: npx tsx examples/client.ts
import { X402AgentToolsClient } from "../src/index.js";

const client = X402AgentToolsClient.fromEnv();
console.log(client.listEndpoints("agentintel").map((e) => `${e.path} $${e.priceUsd}`));

const quote = await client.call("agentintel", "/v1/domain/intel", { domain: "example.com" }, { quoteOnly: true });
console.log("quote status", quote.status, JSON.stringify(quote.paymentRequired).slice(0, 200));

if (client.hasWallet) {
  const audit = await client.call("agentintel", "/v1/web/audit", { url: "https://example.com" });
  console.log("audit", audit.status, audit.data);
}
