# x402-agent-tools

[![Glama MCP Server](https://glama.ai/mcp/servers/Csababoss-ai/x402-agent-tools/badge)](https://glama.ai/mcp/servers/Csababoss-ai/x402-agent-tools)

> **Browse all 15 APIs, interactive docs, free x402 tools, and live status at [rolenod.com](https://rolenod.com)** · machine-readable index for AI agents: [rolenod.com/llms.txt](https://rolenod.com/llms.txt)

MCP server, CLI and TypeScript client for **15 pay-per-call x402 API baskets (99 paid endpoints)**. It exposes **100 MCP tools**: one tool per paid endpoint plus the free `x402_list_endpoints` discovery tool. Payments are **USDC on Base**, with no API keys or accounts.

1. **AgentIntel**: https://agentintel-x402-api.vercel.app ([x402scan listing](https://www.x402scan.com/server/30b64495-85f1-464a-a3d5-aff9d864c6c4)). Web-to-Markdown, feeds/sitemaps, PDF text extraction, domain recon, SEO/GEO and AI-crawler readiness audits.
2. **ChainPulse**: https://chainpulse-x402-api.vercel.app ([x402scan listing](https://www.x402scan.com/server/95bcd522-1c71-49cd-b767-0ff0df923c5e)). Live token snapshots, DeFi yields, token security scans, wallet profiles, trending DEX pools, token due diligence and token comparisons.
3. **DevIntel**: https://devintel-x402-api.vercel.app ([x402scan listing](https://www.x402scan.com/server/2f76eb8e-59a4-4d57-b952-a3803242da92)). npm/PyPI package health audits, OSV.dev CVE scans, GitHub repository due diligence (including OpenSSF Scorecard), passive subdomain discovery, supply-chain security reports and repository comparisons.
4. **FinPulse**: https://finpulse-x402-api.vercel.app ([x402scan listing](https://www.x402scan.com/server/d24959eb-674c-4648-a2aa-35f718fcfb6c)). Live stock/ETF/crypto quotes, FX rates, SEC EDGAR company filings, World Bank macro snapshots, market movers, company briefs and multi-stock comparisons.
5. **GeoReach**: https://georeach-x402-api.vercel.app ([x402scan listing](https://www.x402scan.com/server/24816427-69a0-4650-8487-c24ca04e263b)). B2B email verification, live weather and air quality, IP intelligence, country and compliance profiles, company enrichment, batch lead enrichment and city comparisons.
6. **SciIntel**: https://sciintel-x402-api.vercel.app ([x402scan listing](https://www.x402scan.com/server/9fc812da-9027-453a-b1c4-ee8744ca4f06)). arXiv and PubMed search, DOI resolution (Crossref + OpenAlex), Wikipedia entity briefs, Hacker News pulse, multi-source literature reviews and research topic comparisons.
7. **MediaForge**: https://mediaforge-x402-api.vercel.app ([x402scan listing](https://www.x402scan.com/server/dd20d26c-0933-4952-b6d5-9ca1d839fbda)). QR codes, SVG charts, OpenGraph social cards, HTML table extraction, image inspection, executive SVG dashboards and social preview audits.
8. **TrustPulse**: https://trustpulse-x402-api.vercel.app ([x402scan listing](https://www.x402scan.com/server/71e97392-0a4a-47b4-a214-21a154d340dd)). GLEIF legal entity (LEI) verification, security.txt checks, privacy/tracker audits, legal and trust page discovery, transport and email security compliance, vendor compliance dossiers and vendor comparisons.
9. **CloudPulse**: https://cloudpulse-x402-api.vercel.app ([x402scan listing](https://www.x402scan.com/server/7ceee9cf-446e-441d-9dfd-68ee6bb01ea0)). BGP/RPKI routing validation, live TLS certificate audits, HTTP/CDN redirect tracing, SPF/DMARC/BIMI/MTA-STS email authentication audits, live cloud provider status aggregation, infrastructure resilience dossiers and benchmarks.
10. **DataForge**: https://dataforge-x402-api.vercel.app ([x402scan listing](https://www.x402scan.com/server/dd77bd58-9d78-4070-a8b9-cefe1193b74b)). CSV profiling, JSON Schema validation and inference, JWT and X.509 inspection, cron and regex explanation, Markdown audits, dataset quality reports and schema/data diffs.
11. **HirePulse**: https://hirepulse-x402-api.vercel.app ([x402 discovery](https://hirepulse-x402-api.vercel.app/.well-known/x402)). Unified Greenhouse, Lever and Ashby job-board data: ATS detection, normalized company jobs, multi-company job search, B2B hiring signals, department breakdowns and competitor hiring comparisons. Apify Actor source: https://github.com/Csababoss-ai/apify-hirepulse
12. **TranscriptPulse**: https://transcriptpulse-x402-api.vercel.app ([x402 discovery](https://transcriptpulse-x402-api.vercel.app/.well-known/x402)). YouTube and short-form video intelligence: video metadata, timed transcripts, opening-hook and keyword analysis, batch metadata, channel recent-video feeds and timestamped transcript search. Apify Actor source: https://github.com/Csababoss-ai/apify-transcriptpulse
13. **LeadPulse**: https://leadpulse-x402-api.vercel.app ([x402 discovery](https://leadpulse-x402-api.vercel.app/.well-known/x402)). B2B company enrichment: company profiles, 50+ technology tech-stack detection, public contacts, pricing-page summaries, batch enrichment and competitor comparisons.
14. **ShopPulse**: https://shoppulse-x402-api.vercel.app ([x402 discovery](https://shoppulse-x402-api.vercel.app/.well-known/x402)). E-commerce intelligence: store platform detection (Shopify, WooCommerce, BigCommerce, Magento...), live Shopify product catalogs and collections, JSON-LD product extraction, price/discount analytics and store comparisons.
15. **SearchPulse**: https://searchpulse-x402-api.vercel.app ([x402 discovery](https://searchpulse-x402-api.vercel.app/.well-known/x402)). SEO & GEO audits: full on-page SEO audit, AI-search (GEO) readiness, sitemap analysis, internal/external link audits and side-by-side SEO comparisons.

All 15 APIs use **x402 v2** (`PAYMENT-REQUIRED` / `PAYMENT-SIGNATURE` headers), scheme `exact`, **USDC on Base** (`eip155:8453`). No API keys or accounts. Prices are **$0.01 to $0.75 per call**.

Registered in the Official MCP Registry as [`io.github.Csababoss-ai/x402-agent-tools`](https://registry.modelcontextprotocol.io/v0.1/servers?search=Csababoss-ai).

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

Discovery: [`/openapi.json`](https://devintel-x402-api.vercel.app/openapi.json) · [`/.well-known/x402`](https://devintel-x402-api.vercel.app/.well-known/x402) · [x402scan](https://www.x402scan.com/server/2f76eb8e-59a4-4d57-b952-a3803242da92)

### FinPulse

| MCP tool | Endpoint | Price | What it returns | Example body |
| --- | --- | --- | --- | --- |
| `finpulse_stock_quote` | `POST /v1/stock/quote` | $0.01 | Live stock/ETF/crypto quote via Yahoo Finance: price, previous close, daily change %, day and 52-week high/low, volume, average volume, period return %, recent daily OHLC bars | `{"ticker":"AAPL"}` |
| `finpulse_fx_rates` | `POST /v1/fx/rates` | $0.01 | Live FX rates (ECB reference rates via Frankfurter, open.er-api.com fallback): base currency, date, conversion rates, converted amounts and inverse rates for target currencies | `{"base":"USD"}` |
| `finpulse_sec_filings` | `POST /v1/sec/filings` | $0.02 | SEC EDGAR company filings: company name, CIK, SIC/industry, fiscal year end, recent filings filtered by form (10-K, 10-Q, 8-K, ...) with filing date, report date, accession number, description and direct EDGAR URLs | `{"ticker":"AAPL"}` |
| `finpulse_macro_country` | `POST /v1/macro/country` | $0.02 | World Bank macro snapshot for a country (ISO-2 or ISO-3): latest GDP (current USD), GDP growth %, inflation (CPI %), unemployment %, population, GDP per capita, observation years and 5-year history | `{"country":"US"}` |
| `finpulse_market_movers` | `POST /v1/market/movers` | $0.02 | Live market movers across benchmarks, mega-caps and crypto (or a custom watchlist): daily % change per ticker, top gainers, top losers, and market breadth (advancers/decliners, average change, mood) | `{"watchlist":["SPY","QQQ","DIA","IWM","NVDA","AAPL","MSFT","GOOGL","AMZN","META","TSLA","BTC-USD","ETH-USD"]}` |
| `finpulse_company_brief` | `POST /v1/company/brief` | $0.50 | Institutional-style company brief: 1-year price analytics (return, annualized volatility, max drawdown, SMA50/200 trend), SEC EDGAR profile and latest 10-K/10-Q/8-K filings, XBRL fundamentals (revenue, net income, assets, cash, shares outstanding, margins, estimated market cap, P/S, P/E) and an executive summary | `{"ticker":"AAPL"}` |
| `finpulse_stocks_compare` | `POST /v1/stocks/compare` | $0.75 | Side-by-side comparison of 2-5 stocks: period return, annualized volatility, max drawdown, latest price, daily change and SEC filing freshness, plus category winners (bestReturn, lowestVolatility, smallestDrawdown, overallLeader) | `{"tickers":["AAPL","MSFT","NVDA"],"range":"3mo"}` |

Discovery: [`/openapi.json`](https://finpulse-x402-api.vercel.app/openapi.json) · [`/.well-known/x402`](https://finpulse-x402-api.vercel.app/.well-known/x402) · [x402scan](https://www.x402scan.com/server/d24959eb-674c-4648-a2aa-35f718fcfb6c)

### GeoReach

| MCP tool | Endpoint | Price | What it returns | Example body |
| --- | --- | --- | --- | --- |
| `georeach_email_verify` | `POST /v1/email/verify` | $0.01 | Email deliverability & lead-quality check: RFC syntax validation, role-based prefix detection, free vs corporate provider, disposable-domain check, live MX lookup with mail provider detection (Google Workspace, Microsoft 365, Proton, Fastmail, Zoho, Cloudflare, AWS SES), SPF & DMARC presence, 0-100 lead quality score | `{"email":"hello@vercel.com"}` |
| `georeach_weather_forecast` | `POST /v1/weather/forecast` | $0.01 | Live weather & air quality for a city or coordinates (Open-Meteo): resolved city/country/coords/timezone, current temperature, feels-like, humidity, wind and weather condition, 1-7 day daily min/max, precipitation, UV and wind forecast, current European & US AQI, PM2.5, PM10 | `{"city":"London"}` |
| `georeach_ip_intel` | `POST /v1/ip/intel` | $0.02 | Public IP intelligence: geolocation (country, region, city, lat/lon, timezone), ASN, ISP/org, reverse DNS hostnames, RDAP network name/handle/CIDR/registry, and cloud/hosting provider signal. Private/reserved IPs are rejected | `{"ip":"1.1.1.1"}` |
| `georeach_country_profile` | `POST /v1/country/profile` | $0.02 | Country & compliance profile by ISO-2, ISO-3 or name: official name, region/subregion, capital, population, currencies, languages, calling code, timezones, EU/EEA/UN membership, GDPR applicability, top-level domains, borders, and next 5 public holidays | `{"country":"GB"}` |
| `georeach_company_enrich` | `POST /v1/company/enrich` | $0.02 | B2B company enrichment from a domain: homepage metadata/OpenGraph/JSON-LD Organization schema, social profiles (X/Twitter, LinkedIn, GitHub, YouTube, Facebook, Instagram), emails found, MX mail provider, SPF/DMARC posture, RDAP registration date/age/registrar, profile completeness score | `{"domain":"vercel.com"}` |
| `georeach_leads_enrich_batch` | `POST /v1/leads/enrich-batch` | $0.50 | Premium batch B2B lead enrichment for up to 15 leads: per-lead email deliverability, corporate vs free/disposable classification, mail stack (MX provider, SPF, DMARC), company homepage/social/registration enrichment, lead scores, breakdown, and prioritized outreach list | `{"leads":[{"email":"hello@vercel.com","domain":"vercel.com"},{"email":"press@stripe.com","domain":"stripe.com"},{"email":"support@github.com","domain":"github.com"}]}` |
| `georeach_locations_compare` | `POST /v1/locations/compare` | $0.75 | Premium side-by-side comparison of 2-5 cities: live weather, 5-day forecast and rain risk, air quality (AQI/PM2.5), country currency/calling code/EU membership, upcoming public holidays, weather comfort scores, and category winners (bestWeather, cleanestAir, warmest, coolest, driestOutlook) | `{"cities":["London","Austin","Tokyo"]}` |

Discovery: [`/openapi.json`](https://georeach-x402-api.vercel.app/openapi.json) · [`/.well-known/x402`](https://georeach-x402-api.vercel.app/.well-known/x402) · [x402scan](https://www.x402scan.com/server/24816427-69a0-4650-8487-c24ca04e263b)

### SciIntel

| MCP tool | Endpoint | Price | What it returns | Example body |
| --- | --- | --- | --- | --- |
| `sciintel_arxiv_search` | `POST /v1/arxiv/search` | $0.01 | arXiv paper search: structured papers with arXiv ID, title, authors, published/updated dates, categories, clean abstract, PDF URL and abstract-page URL (relevance or newest first) | `{"query":"large language model agents"}` |
| `sciintel_wiki_brief` | `POST /v1/wiki/brief` | $0.01 | Wikipedia entity brief: canonical title, description, clean extract, Wikidata ID, thumbnail URL, page URL, last modified, and related topics (with search fallback for misspellings) | `{"topic":"Artificial intelligence"}` |
| `sciintel_doi_resolve` | `POST /v1/doi/resolve` | $0.02 | DOI resolver via Crossref + OpenAlex: title, authors, journal/venue, year, citation count, open-access status and PDF URL, abstract, topics/concepts, BibTeX and APA citation | `{"doi":"10.1038/nature14539"}` |
| `sciintel_pubmed_search` | `POST /v1/pubmed/search` | $0.02 | PubMed biomedical literature search via NCBI E-utilities: PMIDs, titles, authors, journal, publication date, DOI, PMC ID, and PubMed URLs | `{"query":"large language model agents"}` |
| `sciintel_hn_pulse` | `POST /v1/hn/pulse` | $0.02 | Hacker News live tech pulse: top or searched stories with title, URL, HN discussion URL, points, comment count, author, timestamp, and engagement velocity | `{"query":"large language model agents"}` |
| `sciintel_research_literature_review` | `POST /v1/research/literature-review` | $0.50 | Premium multi-source literature review: OpenAlex most-cited foundational papers + newest arXiv preprints + Wikipedia overview + Hacker News industry discussions, deduplicated by DOI/title, with citation stats, open-access PDFs, and key themes | `{"query":"autonomous AI agents","limit":10}` |
| `sciintel_research_compare_topics` | `POST /v1/research/compare-topics` | $0.75 | Premium side-by-side comparison of 2-5 research/tech topics: OpenAlex publication & citation volume, arXiv 30-day submission velocity, Hacker News builder buzz, momentum scores and category winners (mostCited, fastestGrowingArxiv, mostDiscussedHN, overallMomentumLeader) | `{"topics":["retrieval augmented generation","model context protocol","AI agents"]}` |

Discovery: [`/openapi.json`](https://sciintel-x402-api.vercel.app/openapi.json) · [`/.well-known/x402`](https://sciintel-x402-api.vercel.app/.well-known/x402) · [x402scan](https://www.x402scan.com/server/9fc812da-9027-453a-b1c4-ee8744ca4f06)

### MediaForge

| MCP tool | Endpoint | Price | What it returns | Example body |
| --- | --- | --- | --- | --- |
| `mediaforge_qr_generate` | `POST /v1/qr/generate` | $0.01 | QR code generator: crisp SVG + PNG data URI, QR version, module count, size and colors for any text or URL (up to 2000 chars) | `{"text":"https://rolenod.com"}` |
| `mediaforge_chart_svg` | `POST /v1/chart/svg` | $0.01 | Deterministic SVG chart renderer (bar, line, donut) with axes, gridlines, value labels and legend; returns SVG, data URI and summary stats (min, max, mean, median, sum, trend %) | `{"title":"Q4 Revenue"}` |
| `mediaforge_og_card` | `POST /v1/og/card` | $0.02 | 1200x630 OpenGraph / Twitter social share card as clean SVG + data URI, with title, subtitle, badge, brand and dark/light/gradient themes | `{"title":"Q4 Revenue"}` |
| `mediaforge_web_tables` | `POST /v1/web/tables` | $0.02 | SSRF-safe HTML table extractor: parses <table> elements from any URL into {headers, rows, rowCount, csv} JSON plus ready-to-use CSV strings | `{"url":"https://en.wikipedia.org/wiki/List_of_countries_by_GDP_(nominal)"}` |
| `mediaforge_image_inspect` | `POST /v1/image/inspect` | $0.02 | SSRF-safe remote image inspector (max 5 MB): detects format from magic bytes (PNG, JPEG, GIF, WebP, SVG, BMP, AVIF), exact width x height, aspect ratio, file size, content-type, cache headers and SHA-256 | `{"imageUrl":"https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_272x92dp.png"}` |
| `mediaforge_report_dashboard_svg` | `POST /v1/report/dashboard-svg` | $0.50 | Premium executive dashboard: KPI cards plus up to 4 synchronized SVG charts composed into one 1200x800 SVG + data URI, with structured metrics rollup | `{"title":"Executive Dashboard — Q4 Overview","kpis":[{"label":"Revenue","value":"$1.24M","delta":"+12.4%"},{"label":"Active users","value":"48,210","delta":"+5.1%"}],"charts":[{"type":"bar","title":"Revenue by Quarter","labels":["Q1","Q2","Q3","Q4"],"values":[120,185,160,240]}],"theme":"dark"}` |
| `mediaforge_brand_og_audit` | `POST /v1/brand/og-audit` | $0.75 | Premium social preview audit of 2-5 URLs: OpenGraph/Twitter metadata, live og:image fetch with real dimensions/size/status, 0-100 visual social readiness score, ranked fixes and category winners | `{"urls":["https://vercel.com","https://stripe.com"]}` |

Discovery: [`/openapi.json`](https://mediaforge-x402-api.vercel.app/openapi.json) · [`/.well-known/x402`](https://mediaforge-x402-api.vercel.app/.well-known/x402) · [x402scan](https://www.x402scan.com/server/dd20d26c-0933-4952-b6d5-9ca1d839fbda)

### TrustPulse

| MCP tool | Endpoint | Price | What it returns | Example body |
| --- | --- | --- | --- | --- |
| `trustpulse_entity_lei` | `POST /v1/entity/lei` | $0.01 | GLEIF legal entity (LEI) verification: 20-character LEI code, legal name, entity status (ACTIVE/INACTIVE), registration status, jurisdiction, headquarters country/city, registration authority, initial registration and next renewal dates, ranked matches | `{"company":"Stripe"}` |
| `trustpulse_site_security_txt` | `POST /v1/site/security-txt` | $0.01 | RFC 9116 security.txt check: fetches /.well-known/security.txt and /security.txt, parses Contact, Expires (and whether expired), Encryption, Acknowledgments, Policy, Canonical, Hiring, and returns an RFC 9116 compliance score (0-100) | `{"domain":"stripe.com"}` |
| `trustpulse_site_trackers` | `POST /v1/site/trackers` | $0.02 | Privacy & tracker footprint audit (SSRF-safe homepage fetch): detects analytics, ad-tech, session-replay, chat/CRM and consent-management platforms (Google Analytics/GTM, Meta Pixel, TikTok, LinkedIn Insight, Segment, PostHog, Mixpanel, Hotjar, FullStory, Intercom, HubSpot, OneTrust, Cookiebot, ...), third-party hosts, Set-Cookie flags (Secure, HttpOnly, SameSite), tracker footprint and privacy scores (0-100) | `{"domain":"stripe.com","url":"https://stripe.com"}` |
| `trustpulse_site_legal_pages` | `POST /v1/site/legal-pages` | $0.02 | Legal & trust page discovery: finds live privacy policy, terms, DPA, trust/security and cookie pages via homepage footer links and common paths, checks HTTP status, detects GDPR/CCPA/SOC 2/ISO 27001/DPO/subprocessor signals, legal-transparency score (0-100) | `{"domain":"stripe.com"}` |
| `trustpulse_site_compliance_headers` | `POST /v1/site/compliance-headers` | $0.02 | Transport & email security compliance: HTTPS redirect, HSTS (max-age, includeSubDomains, preload), CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, DNS CAA, DNSSEC, MX, SPF and DMARC (with DNS-over-HTTPS fallback), 0-100 compliance score and grade A+ to F | `{"domain":"stripe.com"}` |
| `trustpulse_vendor_compliance_dossier` | `POST /v1/vendor/compliance-dossier` | $0.50 | Full B2B procurement compliance dossier: GLEIF LEI verification + RFC 9116 security.txt + legal/trust pages + tracker/cookie audit + transport/email security in parallel, synthesized into an overall vendor trust score (0-100), risk tier (low/medium/high), passing controls and compliance gaps | `{"domain":"stripe.com","company":"Stripe"}` |
| `trustpulse_vendors_compare` | `POST /v1/vendors/compare` | $0.75 | Side-by-side vendor compliance comparison of 2-5 vendors: compliance dossier per vendor, comparison matrix, ranking, and category winners (mostCompliant, fewestTrackers, strongestHeaders, overallTrustLeader) | `{"vendors":[{"domain":"stripe.com","company":"Stripe"},{"domain":"vercel.com","company":"Vercel"}]}` |

Discovery: [`/openapi.json`](https://trustpulse-x402-api.vercel.app/openapi.json) · [`/.well-known/x402`](https://trustpulse-x402-api.vercel.app/.well-known/x402) · [x402scan](https://www.x402scan.com/server/71e97392-0a4a-47b4-a214-21a154d340dd)

### CloudPulse

| MCP tool | Endpoint | Price | What it returns | Example body |
| --- | --- | --- | --- | --- |
| `cloudpulse_net_bgp_rpki` | `POST /v1/net/bgp-rpki` | $0.01 | BGP routing & RPKI origin validation for an IP or domain (domain resolved via DNS-over-HTTPS): announced BGP prefix, origin ASN(s), AS holder name, registry block, RPKI ROA validity (valid/invalid/unknown), multi-origin (MOAS) flag and a BGP security score, via the free RIPEstat Data API | `{"domain":"cloudflare.com","ip":"1.1.1.1"}` |
| `cloudpulse_net_tls_audit` | `POST /v1/net/tls-audit` | $0.01 | Live TLS inspection on port 443 (SSRF-safe): certificate subject, issuer, SAN count and sample, validFrom/validTo, days until expiry, serial, SHA-256 fingerprint, signature algorithm, key type/size, chain length, negotiated TLS protocol, cipher suite, ALPN, chain trust, self-signed/expired checks, issues and a 0-100 TLS health score with grade | `{"domain":"cloudflare.com"}` |
| `cloudpulse_net_http_trace` | `POST /v1/net/http-trace` | $0.02 | HTTP redirect chain trace (up to 10 hops, SSRF-safe, every hop re-validated) for a URL or domain: per-hop status, Location, timing ms, final URL and status, HTTP-to-HTTPS upgrade check, server/CDN fingerprint (Cloudflare, Vercel, Fastly, AWS CloudFront, Akamai, Netlify, ...), HSTS, Alt-Svc / HTTP/3, compression, cache and security headers, 0-100 HTTP resilience score | `{"domain":"cloudflare.com","url":"https://cloudflare.com"}` |
| `cloudpulse_net_email_auth` | `POST /v1/net/email-auth` | $0.02 | Email authentication & transport security audit via DNS-over-HTTPS: MX records + provider detection (Google Workspace, Microsoft 365, Proton, Fastmail, ...), SPF record with recursive DNS-lookup count and all-mechanism policy, DMARC policy (none/quarantine/reject) with pct/rua/ruf/alignment, BIMI, MTA-STS (TXT + policy file mode/mx), TLS-RPT, 0-100 email security score and grade | `{"domain":"cloudflare.com"}` |
| `cloudpulse_cloud_status` | `POST /v1/cloud/status` | $0.02 | Live status aggregator across major cloud & developer providers (GitHub, Cloudflare, Vercel, OpenAI, Anthropic, Stripe; optionally Netlify, npm, Supabase) from their free public status JSON: overall indicator per provider, active incident count, active incidents, degraded components, scheduled maintenance and impacted providers; optional 'providers' filter | `{"domain":"cloudflare.com"}` |
| `cloudpulse_infra_resilience_report` | `POST /v1/infra/resilience-report` | $0.50 | Comprehensive single-domain infrastructure & security resilience dossier: BGP/RPKI, TLS certificate audit, HTTP/CDN trace, email authentication (SPF/DMARC/BIMI/MTA-STS/TLS-RPT) and DNS resilience (nameserver redundancy, DNSSEC, CAA, IPv6), combined into an overall resilience score (0-100), grade, risk tier and prioritized remediation recommendations | `{"domain":"cloudflare.com"}` |
| `cloudpulse_infra_compare` | `POST /v1/infra/compare` | $0.75 | Side-by-side infrastructure & security resilience benchmark for 2-5 domains (default ["cloudflare.com","vercel.com"]): full resilience profile per domain, comparison matrix, ranking, category winners (TLS, HTTP/CDN, Email Auth, BGP/RPKI, DNS, overall) and a ranked summary | `{"domains":["cloudflare.com","vercel.com"]}` |

Discovery: [`/openapi.json`](https://cloudpulse-x402-api.vercel.app/openapi.json) · [`/.well-known/x402`](https://cloudpulse-x402-api.vercel.app/.well-known/x402) · [x402scan](https://www.x402scan.com/server/7ceee9cf-446e-441d-9dfd-68ee6bb01ea0)


### DataForge

| MCP tool | Endpoint | Price | What it returns | Example body |
| --- | --- | --- | --- | --- |
| `dataforge_data_csv_profile` | `POST /v1/data/csv-profile` | $0.01 | CSV profiler: parses rows/headers (quoted commas and newlines, auto-detected delimiters), infers column types (integer, number, boolean, date, email, url, uuid, string), and returns per-column null count/%, distinct count, top values, numeric min/max/mean/median/p95/std-dev/quartiles, IQR/z-score outliers, date ranges, duplicate rows, anomalies and JSON sample rows | `{"csv":"order_id,region,revenue\n1001,EU,59.97\n1002,US,49.50"}` |
| `dataforge_data_json_schema_validate` | `POST /v1/data/json-schema-validate` | $0.01 | JSON Schema validator & inferrer: validates 'data' against a Draft-04/06/07/2019-09/2020-12 schema and returns structured errors (path, keyword, message, expected/actual), or infers a clean JSON Schema (types, formats, required fields, merged array-of-object shapes) from 'data' when 'schema' is omitted or inferSchema=true | `{"data":{"id":"ord_1001","customer":{"email":"alice@example.com","name":"Alice"},"items":[{"sku":"SKU-1","qty":3,"price":19.99}],"total":59.97,"currency":"USD","paid":true},"schema":{"type":"object","required":["id","total"],"properties":{"id":{"type":"string","pattern":"^ord_[0-9]+$"},"total":{"type":"number","minimum":0},"currency":{"type":"string","minLength":3,"maxLength":3},"paid":{"type":"boolean"}}}}` |
| `dataforge_data_jwt_x509_inspect` | `POST /v1/data/jwt-x509-inspect` | $0.02 | JWT & X.509 inspector: decodes JWT header/payload, computes expiry status (expired, expiresInSeconds, issuedAt, lifetime) and runs security checks (alg none, HMAC/algorithm-confusion, missing exp/aud/iss, jku/x5u, suspicious kid, long lifetime); or parses a PEM X.509 certificate (subject, issuer, validity, daysUntilExpiry, SHA-256 fingerprint, SANs, key usage, key type/size, chain links). Stateless: tokens are never logged or stored | `{"jwt":"eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImRhdGFmb3JnZS1zYW1wbGUtMjAyNiJ9.eyJpc3MiOiJodHRwczovL2F1dGguZGF0YWZvcmdlLmV4YW1wbGUiLCJzdWIiOiJhZ2VudC1kZW1vLTAwMSIsImF1ZCI6Imh0dHBzOi8vYXBpLmRhdGFmb3JnZS5leGFtcGxlIiwiaWF0IjoxNzk3NTgwODA0LCJleHAiOjE3OTc1ODQ0MDQsInNjb3BlIjoiZGF0YTpyZWFkIGRhdGE6d3JpdGUiLCJyb2xlIjoiYW5hbHlzdCJ9.bQNd9lZjqAXcvsBIbjiIlRaMobOAQRG6d8-SuWjnv1HgoXiUlCt7DWR6Rb8vDCkMLmUt9NLodmM5J8Ety8XX5Q"}` |
| `dataforge_data_cron_regex_explain` | `POST /v1/data/cron-regex-explain` | $0.02 | Cron & regex explainer: human-readable explanation of a 5-field cron expression (lists, ranges, steps, names, aliases) with the next N run times in UTC (N up to 20), and/or a token-by-token regex explanation with match results, numbered/named capture groups and a static ReDoS risk check (nested quantifiers, overlapping alternations); regex execution is sandboxed with a hard timeout | `{"cron":"*/15 9-17 * * 1-5","regex":"^(?<user>[\\w.+-]+)@(?<domain>[\\w-]+(?:\\.[\\w-]+)+)$"}` |
| `dataforge_data_markdown_audit` | `POST /v1/data/markdown-audit` | $0.02 | Markdown audit: sanitized HTML (raw HTML escaped, javascript: URLs neutralized), table of contents with heading slugs and levels, extracted links, images and code blocks, word/sentence/syllable counts, estimated reading time, Flesch Reading Ease and Flesch-Kincaid grade, plus heading-hierarchy and SEO structure warnings with a 0-100 structure score | `{"markdown":"# Getting Started with x402\n\nx402 lets **AI agents** pay for API calls with *USDC on Base*.\n\n## How payment works\n\n1. Send a request.\n2. Receive HTTP 402.\n3. Retry with payment.\n\nRead the [x402 documentation](https://docs.x402.org)."}` |
| `dataforge_data_dataset_quality_report` | `POST /v1/data/dataset-quality-report` | $0.50 | Dataset quality audit for CSV or JSON records (up to 10,000 rows): inferred JSON Schema, per-column profile, completeness matrix, exact and near-duplicate row detection, numeric outlier scan (IQR and z-score), consistency checks (mixed types, casing, date formats, invalid emails), PII pattern detection (emails, phones, SSN, IBAN, payment cards, IPs — masked in the report), overall 0-100 quality score with grade and prioritized cleaning recommendations | `{"csv":"order_id,region,revenue\n1001,EU,59.97\n1002,US,49.50"}` |
| `dataforge_data_schema_diff` | `POST /v1/data/schema-diff` | $0.75 | Schema & data diff: compares 'before' and 'after' (two JSON objects/arrays, two CSV strings/record arrays, or two JSON Schemas) with added/removed/renamed-candidate fields, type changes, constraint and enum changes, breaking vs non-breaking classification, per-column null and numeric distribution drift, row-level added/removed/changed summary (keyed by id column when available) and a prioritized migration checklist | `{"before":{"id":"ord_1001","region":"EU","total":59.97,"currency":"USD","notes":"gift"},"after":{"id":"ord_1001","market":"EU","total":"59.97","currency":"USD","channel":"web"}}` |
| `dataforge_data_pii_compliance_audit` | `POST /v1/data/pii-compliance-audit` | $1.00 | Deep PII, secret & regulatory compliance audit (GDPR, CCPA, HIPAA, PCI-DSS, SOC2), k-anonymity check & sanitized dataset preview |
| `dataforge_data_dataset_reconcile` | `POST /v1/data/dataset-reconcile` | $1.25 | Multi-table dataset & financial ledger reconciliation with fuzzy entity resolution, numeric totals & exception queue |
| `dataforge_data_ml_readiness_dossier` | `POST /v1/data/ml-readiness-dossier` | $1.50 | ML & analytics readiness audit: leakage/collinearity scan, correlation matrix, feature recipes, PostgreSQL DDL & scikit-learn pipeline |

Discovery: [`/openapi.json`](https://dataforge-x402-api.vercel.app/openapi.json) · [`/.well-known/x402`](https://dataforge-x402-api.vercel.app/.well-known/x402) · [x402scan](https://www.x402scan.com/server/dd77bd58-9d78-4070-a8b9-cefe1193b74b)

### HirePulse

| MCP tool | Endpoint | Price | What it returns | Example body |
| --- | --- | --- | --- | --- |
| `hirepulse_ats_detect` | `POST /v1/ats/detect` | $0.01 | Detect which ATS (Greenhouse, Lever, or Ashby) a company uses, total open roles, and public board URL | `{"company_slug":"stripe"}` |
| `hirepulse_jobs_company` | `POST /v1/jobs/company` | $0.02 | Fetch and normalize open jobs for a company from Greenhouse, Lever, or Ashby with keyword, remote, and limit filters | `{"company_slug":"stripe","ats":"auto","keyword":"","remote_only":false,"limit":25}` |
| `hirepulse_jobs_search_multi` | `POST /v1/jobs/search-multi` | $0.04 | Scan multiple companies across Greenhouse, Lever, and Ashby in parallel and return unified normalized job listings | `{"companies":["stripe","figma","linear"],"keyword":"engineer","remote_only":false}` |
| `hirepulse_hiring_signals` | `POST /v1/hiring/signals` | $0.03 | Compute B2B hiring signals for a company: total open roles, department breakdown (engineering, AI/ML, sales, marketing, ops), remote %, seniority mix, and hiring velocity | `{"company_slug":"stripe","ats":"auto"}` |
| `hirepulse_jobs_departments` | `POST /v1/jobs/departments` | $0.02 | Return structured department and location headcount distribution for a company's open roles | `{"company_slug":"linear","ats":"auto"}` |
| `hirepulse_jobs_compare` | `POST /v1/jobs/compare` | $0.05 | Compare open-role hiring signals, department focus, remote %, and AI/ML investment across 2-5 competitor companies side by side | `{"companies":["stripe","linear","ramp"]}` |

Discovery: [`/openapi.json`](https://hirepulse-x402-api.vercel.app/openapi.json) · [`/.well-known/x402`](https://hirepulse-x402-api.vercel.app/.well-known/x402) · [`/llms.txt`](https://hirepulse-x402-api.vercel.app/llms.txt)

### TranscriptPulse

| MCP tool | Endpoint | Price | What it returns | Example body |
| --- | --- | --- | --- | --- |
| `transcriptpulse_video_metadata` | `POST /v1/video/metadata` | $0.01 | Extract YouTube video metadata: title, author, channel URL, thumbnail, duration, view count, publish date, description, tags, and available caption languages | `{"url":"https://www.youtube.com/watch?v=d`w4w9WgXc`"}` |
| `transcriptpulse_video_transcript` | `POST /v1/video/transcript` | $0.02 | Extract timed transcript segments, full clean text, word count, and caption language for any public YouTube video or Short | `{"url":"https://www.youtube.com/watch?v=d`w4w9WgXc`","lang":"en","include_segments":true}` |
| `transcriptpulse_video_analyze` | `POST /v1/video/analyze` | $0.03 | Analyze a YouTube video's transcript and metadata: opening 30s hook text & signals, top keywords, reading time, speaking pace (WPM), key sentences, and chapters | `{"url":"https://www.youtube.com/watch?v=d`w4w9WgXc`","lang":"en","hook_seconds":30}` |
| `transcriptpulse_video_batch_metadata` | `POST /v1/video/batch-metadata` | $0.04 | Extract structured metadata in parallel for up to 10 YouTube video URLs or IDs in a single API call | `{"urls":["https://www.youtube.com/watch?v=d`w4w9WgXc`","https://www.youtube.com/watch?v=d`w4w9WgXc`"]}` |
| `transcriptpulse_channel_recent` | `POST /v1/channel/recent` | $0.02 | Fetch a YouTube channel's recent videos (title, URL, video ID, publish date, thumbnail, summary) from a channel ID, @handle, or channel URL | `{"channel":"@GoogleDevelopers","limit":10}` |
| `transcriptpulse_video_search_transcript` | `POST /v1/video/search-transcript` | $0.02 | Search a YouTube video's transcript for keywords or phrases and return matching timestamped clips with direct ?t=XXs jump URLs | `{"url":"https://www.youtube.com/watch?v=d`w4w9WgXc`","query":"never gonna","lang":"en","limit":10}` |

Discovery: [`/openapi.json`](https://transcriptpulse-x402-api.vercel.app/openapi.json) · [`/.well-known/x402`](https://transcriptpulse-x402-api.vercel.app/.well-known/x402)

### LeadPulse

| MCP tool | Endpoint | Price | What it returns | Example body |
| --- | --- | --- | --- | --- |
| `leadpulse_company_enrich` | `POST /v1/company/enrich` | $0.02 | Enrich a company domain: name, tagline, description, social profiles, public emails, key pages, favicon/OG image and tech stack summary | `{"domain":"linear.app"}` |
| `leadpulse_company_tech_stack` | `POST /v1/company/tech-stack` | $0.02 | Detect 50+ technologies (CDN/hosting, frameworks, CMS, analytics, marketing, payments) from live HTTP headers and HTML signatures | `{"domain":"vercel.com"}` |
| `leadpulse_company_contacts` | `POST /v1/company/contacts` | $0.02 | Extract public contact emails, mailto links, social URLs and contact page URLs from the homepage, /contact and /about (max 3 pages) | `{"domain":"stripe.com"}` |
| `leadpulse_company_pricing_summary` | `POST /v1/company/pricing-summary` | $0.03 | Find a company's pricing page and extract price points, plan tiers, free tier, trial, enterprise, per-seat and billing-period signals | `{"domain":"linear.app"}` |
| `leadpulse_company_batch_enrich` | `POST /v1/company/batch-enrich` | $0.05 | Enrich up to 5 company domains concurrently in one call | `{"domains":["stripe.com","linear.app","vercel.com"]}` |
| `leadpulse_company_compare` | `POST /v1/company/compare` | $0.04 | Compare 2-4 competitor domains side by side on tech stack, social channels, pricing signals and key pages | `{"domains":["linear.app","vercel.com"]}` |

Discovery: [`/openapi.json`](https://leadpulse-x402-api.vercel.app/openapi.json) · [`/.well-known/x402`](https://leadpulse-x402-api.vercel.app/.well-known/x402)

### ShopPulse

| MCP tool | Endpoint | Price | What it returns | Example body |
| --- | --- | --- | --- | --- |
| `shoppulse_store_detect` | `POST /v1/store/detect` | $0.01 | Detect e-commerce platform (Shopify, WooCommerce, BigCommerce, Magento, Squarespace, Webflow, Custom), currency signals, sitemap URLs, and store title/description | `{"domain":"allbirds.com"}` |
| `shoppulse_shopify_products` | `POST /v1/shopify/products` | $0.02 | Fetch live public /products.json catalog from any Shopify store with prices, compare-at discounts, variants, availability, tags, vendors, and pagination | `{"domain":"allbirds.com","limit":25,"page":1}` |
| `shoppulse_product_extract` | `POST /v1/product/extract` | $0.02 | Extract structured product metadata (JSON-LD Product/Offer, OpenGraph, Twitter, price, currency, availability, brand, SKU, rating, images) from any product URL | `{"url":"https://www.allbirds.com/products/womens-featherbed-insole-dasher-nz"}` |
| `shoppulse_store_collections` | `POST /v1/store/collections` | $0.02 | Fetch public /collections.json category list from a Shopify store including title, handle, products_count, description, and updated_at | `{"domain":"allbirds.com","limit":50,"page":1}` |
| `shoppulse_store_price_stats` | `POST /v1/store/price-stats` | $0.03 | Analyze a Shopify store catalog to compute total products/variants, min/max/average/median price, discount rate, out-of-stock rate, top vendors, and top tags | `{"domain":"allbirds.com","limit":100}` |
| `shoppulse_store_compare` | `POST /v1/store/compare` | $0.04 | Compare 2-3 Shopify stores side-by-side on product count, price range, average/median price, discount rate, out-of-stock rate, and top categories | `{"domains":["allbirds.com","kith.com"],"limit":50}` |

Discovery: [`/openapi.json`](https://shoppulse-x402-api.vercel.app/openapi.json) · [`/.well-known/x402`](https://shoppulse-x402-api.vercel.app/.well-known/x402)

### SearchPulse

| MCP tool | Endpoint | Price | What it returns | Example body |
| --- | --- | --- | --- | --- |
| `searchpulse_seo_audit` | `POST /v1/seo/audit` | $0.02 | Full on-page SEO audit: title/meta length, canonical, viewport/lang/robots, H1-H3 hierarchy, word count, image alt coverage, OpenGraph/Twitter, JSON-LD types, 0-100 score and prioritized fixes | `{"url":"vercel.com"}` |
| `searchpulse_geo_readiness` | `POST /v1/geo/readiness` | $0.02 | AI-search (GEO) readiness: robots.txt allow/block for GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Google-Extended, llms.txt presence & links, JSON-LD, 0-100 score, A-F grade and recommendations | `{"url":"rolenod-devtools.vercel.app"}` |
| `searchpulse_seo_sitemap` | `POST /v1/seo/sitemap` | $0.02 | Discover and parse sitemap.xml (via robots.txt or /sitemap.xml, sitemap index up to 5 children): URL count, sample URLs, lastmod freshness, top path segments | `{"url":"vercel.com"}` |
| `searchpulse_seo_links` | `POST /v1/seo/links` | $0.02 | Extract page links: internal vs external, nofollow/sponsored/ugc ratios, anchor text summary, and HTTP status check of up to 10 sampled links to find broken links | `{"url":"vercel.com","checkStatus":true}` |
| `searchpulse_seo_compare` | `POST /v1/seo/compare` | $0.04 | Side-by-side SEO & GEO benchmark of 2-4 competitor URLs: scores, title/meta quality, schema types, AI-crawler access, llms.txt and winner per metric | `{"urls":["vercel.com","linear.app"]}` |

Discovery: [`/openapi.json`](https://searchpulse-x402-api.vercel.app/openapi.json) · [`/.well-known/x402`](https://searchpulse-x402-api.vercel.app/.well-known/x402)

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
- One tool per endpoint (99 total across the 15 baskets, names in the tables above). Each takes the endpoint's JSON body fields plus an optional `quote_only` boolean.

Environment variables:

| Variable | Meaning |
| --- | --- |
| `EVM_PRIVATE_KEY` | Private key of a Base wallet holding USDC. If unset, tools never pay and instead return the decoded HTTP 402 payment requirements (useful for checking price and payTo). |
| `X402_MAX_PRICE_USD` | Per-call spending cap in USD. Default `1.00`. Calls priced above it are refused before any payment is signed. |

Use a dedicated wallet with a small USDC balance. The key is read from the environment only and is never logged.

## CLI

```bash
npx -y github:Csababoss-ai/x402-agent-tools list                       # all endpoints with prices
npx -y github:Csababoss-ai/x402-agent-tools quote agentintel /v1/web/markdown '{"url":"https://example.com"}'
EVM_PRIVATE_KEY=0x... npx -y github:Csababoss-ai/x402-agent-tools call chainpulse /v1/token/security '{"chain":"base","symbol":"USDC"}'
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


## Available Everywhere — Quick Links

- **RapidAPI Hub** (credit card, $0 free tier + $9/$29/$79 plans):
  - AgentIntel: https://rapidapi.com/rolenod/api/agentintel
  - DevIntel: https://rapidapi.com/rolenod/api/devintel
  - DataForge: https://rapidapi.com/rolenod/api/dataforge5
  - FinPulse: https://rapidapi.com/rolenod/api/finpulse
  - ChainPulse: https://rapidapi.com/rolenod/api/chainpulse
  - TrustPulse: https://rapidapi.com/rolenod/api/trustpulse
  - GeoReach: https://rapidapi.com/rolenod/api/georeach
  - SciIntel: https://rapidapi.com/rolenod/api/sciintel
  - MediaForge: https://rapidapi.com/rolenod/api/mediaforge
  - CloudPulse: https://rapidapi.com/rolenod/api/cloudpulse
- **Rolenod DevTools** (10 free in-browser tools: Web-to-Markdown, Email SPF/DKIM/DMARC checker, JSON Schema validator, CSV profiler, npm audit, ATS job-board checker, MCP config builder, AI-crawler robots.txt/llms.txt checker, x402 header inspector, cron builder): https://rolenod-devtools.vercel.app
- **HirePulse** job-board & hiring-signal API (Greenhouse/Lever/Ashby, x402): https://hirepulse-x402-api.vercel.app · Apify Actor source: https://github.com/Csababoss-ai/apify-hirepulse
- **TranscriptPulse** YouTube transcript & video-hook API (x402): https://transcriptpulse-x402-api.vercel.app · Apify Actor source: https://github.com/Csababoss-ai/apify-transcriptpulse
- **LeadPulse** B2B company, tech-stack & contact enrichment API (x402): https://leadpulse-x402-api.vercel.app
- **Apify Store** (5 live Actors):
  - AgentIntel: https://apify.com/rolenod/apify-agentintel
  - DevIntel: https://apify.com/rolenod/apify-devintel
  - DataForge: https://apify.com/rolenod/apify-dataforge
  - HirePulse: https://apify.com/rolenod/apify-hirepulse
  - TranscriptPulse: https://apify.com/rolenod/apify-transcriptpulse
- **Direct x402 pay-per-call** ($0.01–$0.75 USDC on Base): https://rolenod.com
- **ShopPulse** e-commerce API (x402): https://shoppulse-x402-api.vercel.app
- **SearchPulse** SEO/GEO audit API (x402): https://searchpulse-x402-api.vercel.app
- **x402 + MCP Monetization Starter Kit** ($19 Instant Download): https://x402-starter-kit-fawn.vercel.app
