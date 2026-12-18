import { wrapFetchWithPaymentFromConfig, decodePaymentResponseHeader } from "@x402/fetch";
import { ExactEvmScheme } from "@x402/evm";
import { privateKeyToAccount } from "viem/accounts";
import { ENDPOINTS, findEndpoint, type EndpointDef } from "./catalog.js";

export interface ClientOptions {
  /** Hex private key of a Base wallet holding USDC. If omitted, calls run unpaid and return the 402 quote. */
  privateKey?: string;
  /** Refuse to pay any single call priced above this many USD. Default 1.00. */
  maxPriceUsd?: number;
  /** Per-request timeout in ms. Default 60000. */
  timeoutMs?: number;
  fetch?: typeof globalThis.fetch;
}

export interface CallResult {
  ok: boolean;
  status: number;
  service: string;
  path: string;
  priceUsd: number;
  paid: boolean;
  /** Decoded PAYMENT-RESPONSE settlement receipt, when the server returned one. */
  settlement?: unknown;
  data?: unknown;
  /** Present when the call was not paid: the decoded x402 payment requirements. */
  paymentRequired?: unknown;
  error?: string;
}

type FetchLike = (input: string | URL | Request, init?: RequestInit) => Promise<Response>;

function decodeB64Json(v: string | null): unknown {
  if (!v) return undefined;
  try {
    return JSON.parse(Buffer.from(v, "base64").toString("utf8"));
  } catch {
    return undefined;
  }
}

export class X402AgentToolsClient {
  readonly hasWallet: boolean;
  readonly maxPriceUsd: number;
  private readonly timeoutMs: number;
  private readonly plainFetch: typeof globalThis.fetch;
  private payingFetch?: FetchLike;

  constructor(opts: ClientOptions = {}) {
    this.plainFetch = opts.fetch ?? globalThis.fetch;
    this.timeoutMs = opts.timeoutMs ?? 60_000;
    this.maxPriceUsd = opts.maxPriceUsd ?? 1;
    this.hasWallet = Boolean(opts.privateKey);
    if (opts.privateKey) {
      const key = opts.privateKey.startsWith("0x") ? opts.privateKey : "0x" + opts.privateKey;
      if (!/^0x[0-9a-fA-F]{64}$/.test(key)) throw new Error("privateKey must be a 32-byte hex string");
      const account = privateKeyToAccount(key as `0x${string}`);
      this.payingFetch = wrapFetchWithPaymentFromConfig(this.plainFetch, {
        schemes: [{ network: "eip155:8453", client: new ExactEvmScheme(account) }],
      }) as FetchLike;
    }
  }

  static fromEnv(env: NodeJS.ProcessEnv = process.env): X402AgentToolsClient {
    const max = env.X402_MAX_PRICE_USD ? Number(env.X402_MAX_PRICE_USD) : undefined;
    return new X402AgentToolsClient({
      privateKey: env.EVM_PRIVATE_KEY || undefined,
      maxPriceUsd: max !== undefined && Number.isFinite(max) ? max : undefined,
    });
  }

  listEndpoints(service?: string): EndpointDef[] {
    return service ? ENDPOINTS.filter((e) => e.service === service) : ENDPOINTS;
  }

  /** Call an endpoint. Pays automatically via x402 v2 when a wallet is configured. */
  async call(service: string, path: string, body: Record<string, unknown> = {}, opts: { quoteOnly?: boolean } = {}): Promise<CallResult> {
    const ep = findEndpoint(service, path);
    if (!ep) {
      return { ok: false, status: 0, service, path, priceUsd: 0, paid: false, error: `Unknown endpoint ${service} ${path}` };
    }
    const url = ep.baseUrl + ep.path;
    const init: RequestInit = {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify(body ?? {}),
      signal: AbortSignal.timeout(this.timeoutMs),
    };
    const base = { service: ep.service, path: ep.path, priceUsd: ep.priceUsd };

    const wantPay = this.hasWallet && !opts.quoteOnly;
    if (wantPay && ep.priceUsd > this.maxPriceUsd) {
      return { ok: false, status: 0, ...base, paid: false, error: `Price $${ep.priceUsd} exceeds X402_MAX_PRICE_USD ($${this.maxPriceUsd}); not paid.` };
    }

    try {
      if (!wantPay) {
        const res = await this.plainFetch(url, init);
        const pr = decodeB64Json(res.headers.get("payment-required"));
        const text = await res.text();
        if (res.status === 402) {
          return {
            ok: false,
            status: 402,
            ...base,
            paid: false,
            paymentRequired: pr ?? safeJson(text),
            error: this.hasWallet ? "Quote only (no payment sent)." : "Payment required. Set EVM_PRIVATE_KEY (Base wallet with USDC) to pay automatically.",
          };
        }
        return { ok: res.ok, status: res.status, ...base, paid: false, data: safeJson(text) };
      }
      const res = await this.payingFetch!(url, init);
      const text = await res.text();
      const receiptHeader = res.headers.get("payment-response");
      let settlement: unknown;
      if (receiptHeader) {
        try { settlement = decodePaymentResponseHeader(receiptHeader); } catch { settlement = decodeB64Json(receiptHeader); }
      }
      if (res.status === 402) {
        return { ok: false, status: 402, ...base, paid: false, paymentRequired: decodeB64Json(res.headers.get("payment-required")) ?? safeJson(text), settlement, error: "Payment was not accepted (check USDC balance on Base and the price cap)." };
      }
      return { ok: res.ok, status: res.status, ...base, paid: Boolean(receiptHeader) || res.ok, settlement, data: safeJson(text), error: res.ok ? undefined : `HTTP ${res.status}` };
    } catch (err) {
      return { ok: false, status: 0, ...base, paid: false, error: err instanceof Error ? err.message : String(err) };
    }
  }
}

function safeJson(text: string): unknown {
  try { return JSON.parse(text); } catch { return text; }
}
