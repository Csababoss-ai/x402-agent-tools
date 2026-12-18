# x402-agent-tools

MCP server, CLI and TypeScript client for three pay-per-call x402 APIs:

- **AgentIntel**: https://agentintel-x402-api.vercel.app ([x402scan listing](https://www.x402scan.com/server/30b64495-85f1-464a-a3d5-aff9d864c6c4)). Web-to-Markdown, feeds/sitemaps, PDF text extraction, domain recon, SEO/GEO and AI-crawler readiness audits.
- **ChainPulse**: https://chainpulse-x402-api.vercel.app ([x402scan listing](https://www.x402scan.com/server/95bcd522-1c71-49cd-b767-0ff0df923c5e)). Live token snapshots, DeFi yields, token security scans, wallet profiles, trending DEX pools, token due diligence and token comparisons.
- **DevIntel**: https://devintel-x402-api.vercel.app. npm/PyPI package health audits, OSV.dev CVE scans, GitHub repository due diligence (including OpenSSF Scorecard), passive subdomain discovery, supply-chain security reports and repository comparisons.

Both use **x402 v2** (`PAYMENT-REQUIRED` / `PAYMENT-SIGNATURE` headers), scheme `exact`, **USDC on Base** (`eip155:8453`). No API keys or accounts. Prices are **$0.01 to $0.75 per call**.

Contact: arnolddd@mail.grokbot.com

## Endpoints

### AgentIntel

| MCP tool | Endpoint | Price | What it returns | Example body |
| --- | --- | --- | --- | --- |
| `agentintel_web_markdown` | `POST /v1/web/markdown` | $0.01 | Fetch any public URL and return clean Markdown, metadata, OpenGraph, JSON-LD, and links | `{"url":"https://example.com"}` |
| `agentintel_domain_intel` | `POST /v1/domain/intel` | $0.02 | Full domain recon: DNS (A/AAAA/MX/NS/TXT/SPF/DMARC), TLS cert, redirect chain, security headers, tech signals, robots/sitemap/llms.txt | `{"domain":"example.com"}` |
| `agentintel_pdf_extract` | `POST /v1/pdf/extract` | $0.02 | Fetch a remote public PDF (up to 5MB) and return clean extracted text, page count, and PDF metadata | `{"url":"https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"}` |
| `agentintel_web_feed` | `POST /v1/web/feed` | $0.01 | Parse any public RSS 2.0, Atom feed, or XML Sitemap into clean structured JSON items | `{"url":"https://hnrss.org/frontpage","limit":20}` |
| `agentintel_web_audit` | `POST /v1/web/audit` | $0.02 | Structured SEO, GEO, and AI-agent-readiness audit (meta tags, headings, JSON-LD, AI crawler rules, llms.txt, scores) | `{"url":"https://example.com"}` |
| `agentintel_site_deep_report` | `POST /v1/site/deep-report` | $0.50 | Premium multi-page site deep report: domain posture (DNS/email security, TLS, security headers, tech), homepage + up to 7 priority internal pages, per-page SEO summaries, aggregate SEO/GEO & AI-agent-readiness scores, prioritized fixes | `{"url":"https://example.com","max_pages":6}` |
| `agentintel_domain_compare` | `POST /v1/domain/compare` | $0.75 | Premium competitor comparison of 2-5 domains: side-by-side matrix of SPF/DMARC email security, TLS, security headers, tech stack, SEO & GEO/AI-agent-readiness scores, AI crawler policy, llms.txt/x402 support, latency, plus category winners and summary | `{"domains":["example.com","iana.org"]}` |

Discovery: [`/openapi.json`](https://agentintel-x402-api.vercel.app/openapi.json) · [`/.well-known/x402`](https://agentintel-x402-api.vercel.app/.well-known/x402)

### ChainPulse

| MCP tool | Endpoint | Price | What it returns | Example body |
| --- | --- | --- | --- | --- |
| `chainpulse_token_snapshot` | `POST /v1/token/snapshot` | $0.01 | Live token snapshot: USD price, 5m/1h/6h/24h price changes, total liquidity, 24h volume, FDV/market cap, 24h buy/sell ratio, top 5 DEX pairs (DexScreener) | `{"chain":"base","address":"0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913","symbol":"USDC"}` |
| `chainpulse_defi_yields` | `POST /v1/defi/yields` | $0.01 | Top DeFi yield pools from DeFiLlama ranked by risk-adjusted APY, filterable by chain, symbol, stablecoin-only, and minimum TVL | `{"chain":"base","address":"0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913","symbol":"USDC"}` |
| `chainpulse_token_security` | `POST /v1/token/security` | $0.02 | Token security scan (GoPlus + DEX liquidity): honeypot, buy/sell tax, mintable, proxy, ownership risks, holder concentration, safetyScore 0-100, riskLevel, red flags | `{"chain":"base","address":"0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913","symbol":"USDC"}` |
| `chainpulse_wallet_profile` | `POST /v1/wallet/profile` | $0.02 | Multi-chain wallet/contract profile: isContract, tx count, native ETH balance, USDC balance, USD estimate per chain (Base, Ethereum, Arbitrum), activity tier, live Base gas price | `{"chain":"base","address":"0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913","symbol":"USDC"}` |
| `chainpulse_base_trending` | `POST /v1/base/trending` | $0.02 | Trending DEX pools (GeckoTerminal) on Base or other chains: price, 1h/24h change, 24h volume, liquidity, buys/sells, low-liquidity and risk warning flags | `{"chain":"base","address":"0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913","symbol":"USDC"}` |
| `chainpulse_token_due_diligence` | `POST /v1/token/due-diligence` | $0.50 | Premium institutional-style token due diligence: GoPlus security audit + multi-pair DEX liquidity/volume + GeckoTerminal pool metrics + on-chain bytecode/supply checks, with overallScore, verdict, strengths, red flags, executive summary | `{"address":"0x4200000000000000000000000000000000000006","chain":"base"}` |
| `chainpulse_token_compare` | `POST /v1/token/compare` | $0.75 | Premium side-by-side comparison of 2-5 tokens: snapshot + security audit each, comparison matrix, category winners (safest, mostLiquid, highestVolume24h, bestBuyPressure, overallLeader) | `{"tokens":[{"address":"0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913","chain":"base"},{"address":"0x4200000000000000000000000000000000000006","chain":"base"}]}` |

Discovery: [`/openapi.json`](https://chainpulse-x402-api.vercel.app/openapi.json) · [`/.well-known/x402`](https://chainpulse-x402-api.vercel.app/.well-known/x402)

### DevIntel

| MCP tool | Endpoint | Price | What it returns | Example body |
| --- | --- | --- | --- | --- |
| `devintel_npm_audit` | `POST /v1/npm/audit` | $0.01 | npm package health audit: latest version, weekly downloads, license, maintainer count, last publish date, days since publish, dependency count, live OSV.dev CVE list, 0-100 health score | `{"package":"express"}` |
| `devintel_pypi_audit` | `POST /v1/pypi/audit` | $0.01 | PyPI package health audit: latest version, summary, license, requires_python, release count, last release date, days since publish, live OSV.dev CVE list, 0-100 health score | `{"package":"requests"}` |
| `devintel_cve_scan` | `POST /v1/cve/scan` | $0.02 | CVE vulnerability scan via OSV.dev for npm, PyPI, Go, crates.io, Maven packages: total vulnerabilities, severity breakdown, top CVEs (ID, summary, aliases, fixed versions, references), recommended upgrade version | `{"package":"express","ecosystem":"npm"}` |
| `devintel_github_repo_intel` | `POST /v1/github/repo-intel` | $0.02 | GitHub repository due diligence: stars, forks, open issues, watchers, language, license, archived flag, last push, latest release, OpenSSF Scorecard overall score and checks, 0-100 maintenance/trust score | `{"repo":"expressjs/express"}` |
| `devintel_domain_subdomains` | `POST /v1/domain/subdomains` | $0.02 | Passive subdomain / attack-surface discovery from public Certificate Transparency logs (crt.sh with Cert Spotter and DNS fallback): unique subdomains, certificate issuers, earliest/latest certificate dates, source flag | `{"domain":"vercel.com","limit":50}` |
| `devintel_stack_security_report` | `POST /v1/stack/security-report` | $0.50 | Premium supply-chain security report for 1-30 packages (OSV.dev batch + registry metadata): total CVEs, vulnerable packages, stale/abandoned warnings, 0-100 supply-chain score, risk level, prioritized remediation | `{"packages":[{"package":"express","ecosystem":"npm"},{"package":"lodash","ecosystem":"npm","version":"4.17.20"},{"package":"requests","ecosystem":"PyPI"}]}` |
| `devintel_github_compare` | `POST /v1/github/compare` | $0.75 | Premium side-by-side comparison of 2-5 GitHub repositories: repo intel + OpenSSF Scorecard each, comparison matrix, category winners (mostPopular, mostActive, mostSecure, overallLeader) | `{"repos":["expressjs/express","fastify/fastify"]}` |

Discovery: [`/openapi.json`](https://devintel-x402-api.vercel.app/openapi.json) · [`/.well-known/x402`](https://devintel-x402-api.vercel.app/.well-known/x402)

## MCP server

Works with any MCP client that launches stdio servers (Claude Desktop, Cursor, and others).

```json
{
  "mcpServers": {
    "x402-agent-tools": {
      "command": "npx",
      "args": ["-y", "github:Csababoss-ai/x402-agent-tools"],
      "env": {
        "EVM_PRIVATE_KEY": "0xYOUR_BASE_WALLET_PRIVATE_KEY",
        "X402_MAX_PRICE_USD": "1.00"
      }
    }
  }
}
```

Until the package is published to npm, `npx github:...` builds it from this repository (it needs `git`). To run from a local clone:

```bash
git clone https://github.com/Csababoss-ai/x402-agent-tools.git
cd x402-agent-tools && npm install && npm run build
# then use: "command": "node", "args": ["/absolute/path/to/x402-agent-tools/dist/mcp.js"]
```

Tools exposed:

- `x402_list_endpoints`: lists every endpoint, price and example input. Free, no network call.
- One tool per endpoint (21 total, names in the tables above). Each takes the endpoint's JSON body fields plus an optional `quote_only` boolean.

Environment variables:

| Variable | Meaning |
| --- | --- |
| `EVM_PRIVATE_KEY` | Private key of a Base wallet holding USDC. If unset, tools never pay and instead return the decoded HTTP 402 payment requirements (useful for checking price and payTo). |
| `X402_MAX_PRICE_USD` | Per-call spending cap in USD. Default `1.00`. Calls priced above it are refused before any payment is signed. |

Use a dedicated wallet with a small USDC balance. The key is read from the environment only and is never logged.

## CLI

```bash
npx x402-agent-tools list                       # all endpoints with prices
npx x402-agent-tools quote agentintel /v1/web/markdown '{"url":"https://example.com"}'
EVM_PRIVATE_KEY=0x... npx x402-agent-tools call chainpulse /v1/token/security '{"chain":"base","symbol":"USDC"}'
```

If the JSON body is omitted, the endpoint's example body is used.

## TypeScript client

```ts
import { X402AgentToolsClient } from "x402-agent-tools";

const client = X402AgentToolsClient.fromEnv(); // reads EVM_PRIVATE_KEY, X402_MAX_PRICE_USD
const res = await client.call("agentintel", "/v1/web/audit", { url: "https://example.com" });
console.log(res.status, res.data, res.settlement);
```

## Direct calls

Inspect the 402 challenge with curl (no payment):

```bash
curl -i -X POST https://agentintel-x402-api.vercel.app/v1/web/markdown \
  -H 'content-type: application/json' \
  -d '{"url":"https://example.com"}'
# HTTP/2 402, payment requirements base64-encoded in the PAYMENT-REQUIRED header
```

Pay with `@x402/fetch`:

```ts
import { wrapFetchWithPaymentFromConfig } from "@x402/fetch";
import { ExactEvmScheme } from "@x402/evm";
import { privateKeyToAccount } from "viem/accounts";

const account = privateKeyToAccount(process.env.EVM_PRIVATE_KEY as `0x${string}`);
const fetchWithPay = wrapFetchWithPaymentFromConfig(fetch, {
  schemes: [{ network: "eip155:8453", client: new ExactEvmScheme(account) }],
});

const res = await fetchWithPay("https://chainpulse-x402-api.vercel.app/v1/token/snapshot", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ chain: "base", symbol: "USDC" }),
});
console.log(await res.json());
```

See [`examples/`](./examples).

## Development

```bash
npm install
npm run typecheck   # tsc --noEmit
npm run build
```

## License

MIT
