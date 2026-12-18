#!/usr/bin/env node
import { ENDPOINTS, toolName } from "./catalog.js";
import { X402AgentToolsClient } from "./client.js";

const [, , cmd, ...rest] = process.argv;
const client = X402AgentToolsClient.fromEnv();

function usage(): never {
  console.error(`Usage:
  x402-agent-tools list [agentintel|chainpulse|devintel|finpulse|georeach|sciintel|mediaforge|trustpulse|cloudpulse|dataforge]
  x402-agent-tools quote <service> <path> [json-body]
  x402-agent-tools call  <service> <path> [json-body]   (pays via x402 if EVM_PRIVATE_KEY is set)`);
  process.exit(2);
}

async function run() {
  if (cmd === "list") {
    for (const e of client.listEndpoints(rest[0])) {
      console.log([toolName(e).padEnd(32), ("$" + e.priceUsd.toFixed(2)).padEnd(6), "POST", e.baseUrl + e.path].join("  "));
    }
    return;
  }
  if (cmd === "quote" || cmd === "call") {
    const [service, path, bodyStr] = rest;
    if (!service || !path) usage();
    let body: Record<string, unknown> = {};
    if (bodyStr) body = JSON.parse(bodyStr);
    else {
      const ep = ENDPOINTS.find((e) => e.service === service && e.path === (path.startsWith("/") ? path : "/" + path));
      if (ep) body = ep.example;
    }
    const r = await client.call(service, path, body, { quoteOnly: cmd === "quote" });
    console.log(JSON.stringify(r, null, 2));
    if (!r.ok && r.status !== 402) process.exitCode = 1;
    return;
  }
  usage();
}

run().catch((e) => { console.error(e instanceof Error ? e.message : e); process.exit(1); });
