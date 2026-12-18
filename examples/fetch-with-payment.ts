// Pay for a ChainPulse call with @x402/fetch (x402 v2, USDC on Base).
// Run: EVM_PRIVATE_KEY=0x... npx tsx examples/fetch-with-payment.ts
import { wrapFetchWithPaymentFromConfig, decodePaymentResponseHeader } from "@x402/fetch";
import { ExactEvmScheme } from "@x402/evm";
import { privateKeyToAccount } from "viem/accounts";

const key = process.env.EVM_PRIVATE_KEY;
if (!key) throw new Error("Set EVM_PRIVATE_KEY to a Base wallet private key holding USDC");

const account = privateKeyToAccount(key as `0x${string}`);
const fetchWithPay = wrapFetchWithPaymentFromConfig(fetch, {
  schemes: [{ network: "eip155:8453", client: new ExactEvmScheme(account) }],
});

const res = await fetchWithPay("https://chainpulse-x402-api.vercel.app/v1/token/snapshot", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ chain: "base", symbol: "USDC" }),
});
console.log("status", res.status);
const receipt = res.headers.get("payment-response");
if (receipt) console.log("settlement", decodePaymentResponseHeader(receipt));
console.log(await res.json());
