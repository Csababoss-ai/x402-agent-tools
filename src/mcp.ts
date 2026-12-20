#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { ENDPOINTS, SERVICES, toolName, type ServiceId } from "./catalog.js";
import { X402AgentToolsClient } from "./client.js";

const VERSION = "0.5.0";

function jsonSchemaToZod(schema: Record<string, unknown> | undefined): z.ZodTypeAny {
  if (!schema) return z.unknown();
  const t = schema.type;
  let out: z.ZodTypeAny;
  if (Array.isArray(schema.enum)) {
    out = z.enum(schema.enum as [string, ...string[]]);
  } else if (Array.isArray(schema.oneOf)) {
    const parts = (schema.oneOf as Record<string, unknown>[]).map(jsonSchemaToZod);
    out = parts.length >= 2 ? z.union(parts as [z.ZodTypeAny, z.ZodTypeAny, ...z.ZodTypeAny[]]) : parts[0] ?? z.unknown();
  } else if (t === "string") {
    out = typeof schema.const === "string" ? z.literal(schema.const) : z.string();
  } else if (t === "integer" || t === "number") {
    let n = t === "integer" ? z.number().int() : z.number();
    if (typeof schema.minimum === "number") n = n.min(schema.minimum);
    if (typeof schema.maximum === "number") n = n.max(schema.maximum);
    out = n;
  } else if (t === "boolean") {
    out = z.boolean();
  } else if (t === "array") {
    let a = z.array(jsonSchemaToZod(schema.items as Record<string, unknown> | undefined));
    if (typeof schema.minItems === "number") a = a.min(schema.minItems);
    if (typeof schema.maxItems === "number") a = a.max(schema.maxItems);
    out = a;
  } else if (t === "object" || schema.properties) {
    const props = (schema.properties ?? {}) as Record<string, Record<string, unknown>>;
    const req = new Set((schema.required as string[] | undefined) ?? []);
    const shape: Record<string, z.ZodTypeAny> = {};
    for (const [k, v] of Object.entries(props)) {
      let f = jsonSchemaToZod(v);
      const bits: string[] = [];
      if (typeof v.description === "string") bits.push(v.description);
      if (v.default !== undefined) bits.push(`default: ${JSON.stringify(v.default)}`);
      if (bits.length) f = f.describe(bits.join(" | "));
      shape[k] = req.has(k) ? f : f.optional();
    }
    out = z.object(shape).passthrough();
  } else {
    out = z.unknown();
  }
  return out;
}

export function createServer(client = X402AgentToolsClient.fromEnv()): McpServer {
  const server = new McpServer({ name: "x402-agent-tools", version: VERSION });

  server.registerTool(
    "x402_list_endpoints",
    {
      title: "List x402 endpoints across all 13 API baskets",
      description: "List all 76 paid endpoints of the 11 x402 API baskets (AgentIntel, ChainPulse, DevIntel, FinPulse, GeoReach, SciIntel, MediaForge, TrustPulse, CloudPulse, DataForge, HirePulse) with path, price (USDC on Base), description and example input. Free; makes no network calls.",
      inputSchema: { service: z.enum(Object.keys(SERVICES) as [ServiceId, ...ServiceId[]]).optional().describe("Limit to one service (basket)") },
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async ({ service }) => {
      const rows = client.listEndpoints(service).map((e) => ({
        tool: toolName(e),
        service: e.service,
        url: e.baseUrl + e.path,
        priceUsd: e.priceUsd,
        description: e.description,
        example: e.example,
      }));
      const payload = { walletConfigured: client.hasWallet, maxPriceUsd: client.maxPriceUsd, services: SERVICES, endpoints: rows };
      return { content: [{ type: "text", text: JSON.stringify(payload, null, 2) }] };
    },
  );

  for (const e of ENDPOINTS) {
    const shape = ((jsonSchemaToZod(e.inputSchema) as z.ZodObject<z.ZodRawShape>).shape ?? {}) as z.ZodRawShape;
    server.registerTool(
      toolName(e),
      {
        title: `${SERVICES[e.service].name}: ${e.path} ($${e.priceUsd.toFixed(2)})`,
        description: `${e.description}. Price: $${e.priceUsd.toFixed(2)} USDC on Base, paid automatically via x402 when EVM_PRIVATE_KEY is set; otherwise returns the 402 payment quote.`,
        inputSchema: {
          ...shape,
          quote_only: z.boolean().optional().describe("If true, do not pay; return the 402 payment requirements only."),
        },
        annotations: { readOnlyHint: true, openWorldHint: true },
      },
      async (args: Record<string, unknown>) => {
        const { quote_only, ...body } = args ?? {};
        const result = await client.call(e.service, e.path, body, { quoteOnly: quote_only === true });
        return {
          content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
          isError: !result.ok && result.status !== 402,
        };
      },
    );
  }
  return server;
}

async function main() {
  const server = createServer();
  await server.connect(new StdioServerTransport());
}

const isEntry = process.argv[1] && /mcp\.(js|ts)$/.test(process.argv[1]);
if (isEntry) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
