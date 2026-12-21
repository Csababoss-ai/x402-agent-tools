// Smoke test: spawns the stdio MCP server, checks list_tools (99 paid + 1 free), catalog vs live openapi.json.
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { ENDPOINTS, SERVICES, toolName } from "../dist/catalog.js";
import { X402AgentToolsClient } from "../dist/client.js";
import assert from "node:assert/strict";

const live = process.argv.includes("--live");
let failures = 0;
const check = (cond, msg) => { if (!cond) { failures++; console.error("FAIL:", msg); } };

const transport = new StdioClientTransport({ command: process.execPath, args: [new URL("../dist/mcp.js", import.meta.url).pathname], env: { PATH: process.env.PATH } });
const client = new Client({ name: "smoke", version: "0.0.0" });
await client.connect(transport);
const info = client.getServerVersion();
check(info?.version === "1.0.0", `server version ${info?.version}`);
const { tools } = await client.listTools();
const names = tools.map((t) => t.name);
const paid = names.filter((n) => n !== "x402_list_endpoints");
check(names.includes("x402_list_endpoints"), "free x402_list_endpoints missing");
check(paid.length === 102, `paid tools = ${paid.length}`);
check(new Set(names).size === names.length, "duplicate tool names");
check(Object.keys(SERVICES).length === 15, `services = ${Object.keys(SERVICES).length}`);
check(ENDPOINTS.length === 102, `catalog endpoints = ${ENDPOINTS.length}`);
const byService = {};
for (const e of ENDPOINTS) byService[e.service] = (byService[e.service] ?? 0) + 1;
for (const [s, n] of Object.entries(byService)) check(n === (({hirepulse:6,transcriptpulse:6,leadpulse:6,shoppulse:6,searchpulse:5})[s] ?? 7), `${s} has ${n} endpoints`);

// schemas: every property of the endpoint input schema is exposed on the tool, plus quote_only
const toolMap = new Map(tools.map((t) => [t.name, t]));
for (const e of ENDPOINTS) {
  const t = toolMap.get(toolName(e));
  check(!!t, `tool missing for ${e.service} ${e.path}`);
  if (!t) continue;
  const props = Object.keys(t.inputSchema?.properties ?? {});
  for (const k of Object.keys(e.inputSchema.properties ?? {})) check(props.includes(k), `${toolName(e)} missing input ${k}`);
  check(props.includes("quote_only"), `${toolName(e)} missing quote_only`);
  check(t.description.includes(`$${e.priceUsd.toFixed(2)}`), `${toolName(e)} price missing in description`);
  check(t.description.includes(e.description.slice(0, 40)), `${toolName(e)} description mismatch`);
}

const list = await client.callTool({ name: "x402_list_endpoints", arguments: {} });
const payload = JSON.parse(list.content[0].text);
check(payload.endpoints.length === 102, `list tool returned ${payload.endpoints.length}`);
check(payload.walletConfigured === false, "wallet should not be configured in smoke test");
const listTp = await client.callTool({ name: "x402_list_endpoints", arguments: { service: "dataforge" } });
check(JSON.parse(listTp.content[0].text).endpoints.length === 10, "service filter dataforge");

// quote_only call through MCP for one endpoint per basket (unpaid, no payment signed)
const quoteStatuses = [];
for (const s of Object.keys(SERVICES)) {
  const e = ENDPOINTS.find((x) => x.service === s);
  const r = await client.callTool({ name: toolName(e), arguments: { ...e.example, quote_only: true } });
  const res = JSON.parse(r.content[0].text);
  quoteStatuses.push(`${s}:${res.status}`);
  check(res.status === 402 && res.paid === false, `${s} ${e.path} quote status ${res.status}`);
}

// catalog vs live openapi.json: path, price, summary, input schema
if (live) {
  for (const s of Object.keys(SERVICES)) {
    const res = await fetch(SERVICES[s].baseUrl + "/openapi.json");
    check(res.ok, `${s} openapi ${res.status}`);
    const oa = await res.json();
    const livePaths = Object.keys(oa.paths).filter((p) => oa.paths[p].post);
    const ours = ENDPOINTS.filter((e) => e.service === s).map((e) => e.path);
    check(JSON.stringify([...livePaths].sort()) === JSON.stringify([...ours].sort()), `${s} paths differ: live ${livePaths} ours ${ours}`);
    for (const e of ENDPOINTS.filter((x) => x.service === s)) {
      const op = oa.paths[e.path]?.post;
      if (!op) continue;
      const price = Number(op["x-payment-info"]?.price?.amount);
      check(price === e.priceUsd, `${s} ${e.path} price live ${price} ours ${e.priceUsd}`);
      check(op.summary === e.description, `${s} ${e.path} description differs`);
      const schema = op.requestBody?.content?.["application/json"]?.schema;
      check(JSON.stringify(schema) === JSON.stringify(e.inputSchema), `${s} ${e.path} inputSchema differs`);
    }
  }
  // unpaid 402 probes with example bodies for all 70 (no payment)
  const c = X402AgentToolsClient.fromEnv({});
  let ok402 = 0;
  for (const e of ENDPOINTS) {
    const r = await c.call(e.service, e.path, e.example, { quoteOnly: true });
    if (r.status === 402) ok402++; else console.error("probe", e.service, e.path, r.status, r.error);
  }
  check(ok402 === ENDPOINTS.length, `unpaid probes returned 402 for ${ok402}/${ENDPOINTS.length}`);
  console.log(`live checks: unpaid 402 probes ${ok402}/${ENDPOINTS.length}`);
}
await client.close();
console.log(`MCP tools: ${tools.length} total = ${paid.length} paid + ${names.length - paid.length} free; services: ${JSON.stringify(byService)}`);
console.log(`MCP quote_only statuses: ${quoteStatuses.join(" ")}`);
console.log(failures ? `${failures} FAILURES` : "ALL CHECKS PASSED");
process.exit(failures ? 1 : 0);
