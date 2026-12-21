// Generated from the live /.well-known/x402 and /openapi.json of each service (2026-12-18).
export type ServiceId = "agentintel" | "chainpulse" | "devintel" | "finpulse" | "georeach" | "sciintel" | "mediaforge" | "trustpulse" | "cloudpulse" | "dataforge" | "hirepulse" | "transcriptpulse" | "leadpulse" | "shoppulse" | "searchpulse";

export interface EndpointDef {
  service: ServiceId;
  baseUrl: string;
  path: string;
  method: "POST";
  priceUsd: number;
  description: string;
  inputSchema: Record<string, unknown>;
  example: Record<string, unknown>;
}

export const SERVICES: Record<ServiceId, { name: string; baseUrl: string; summary: string; x402scan: string }> = {
  agentintel: {
    name: "AgentIntel",
    baseUrl: "https://agentintel-x402-api.vercel.app",
    summary: "Web-to-Markdown, RSS/sitemap parsing, PDF text extraction, domain recon, SEO/GEO and AI-crawler readiness audits.",
    x402scan: "https://www.x402scan.com/server/30b64495-85f1-464a-a3d5-aff9d864c6c4",
  },
  chainpulse: {
    name: "ChainPulse",
    baseUrl: "https://chainpulse-x402-api.vercel.app",
    summary: "Live token snapshots, DeFi yields, token security scans, wallet profiles, trending DEX pools, token due diligence and comparisons.",
    x402scan: "https://www.x402scan.com/server/95bcd522-1c71-49cd-b767-0ff0df923c5e",
  },
  devintel: {
    name: "DevIntel",
    baseUrl: "https://devintel-x402-api.vercel.app",
    summary: "npm/PyPI package health audits, OSV.dev CVE scans, GitHub repository due diligence, passive subdomain discovery, supply-chain security reports and repository comparisons.",
    x402scan: "https://www.x402scan.com/server/2f76eb8e-59a4-4d57-b952-a3803242da92",
  },
  finpulse: {
    name: "FinPulse",
    baseUrl: "https://finpulse-x402-api.vercel.app",
    summary: "Live stock/ETF/crypto quotes, FX rates, SEC EDGAR filings, World Bank macro indicators, market movers, company briefs and multi-stock comparisons.",
    x402scan: "https://www.x402scan.com/server/d24959eb-674c-4648-a2aa-35f718fcfb6c",
  },
  georeach: {
    name: "GeoReach",
    baseUrl: "https://georeach-x402-api.vercel.app",
    summary: "B2B email verification, live weather and air quality, IP/ASN intelligence, country and compliance profiles, company enrichment, batch lead enrichment and city comparisons.",
    x402scan: "https://www.x402scan.com/server/24816427-69a0-4650-8487-c24ca04e263b",
  },
  sciintel: {
    name: "SciIntel",
    baseUrl: "https://sciintel-x402-api.vercel.app",
    summary: "arXiv and PubMed search, Crossref/OpenAlex DOI resolution, Wikipedia entity briefs, Hacker News pulse, multi-source literature reviews and research topic comparisons.",
    x402scan: "https://www.x402scan.com/server/9fc812da-9027-453a-b1c4-ee8744ca4f06",
  },
  mediaforge: {
    name: "MediaForge",
    baseUrl: "https://mediaforge-x402-api.vercel.app",
    summary: "QR codes, SVG charts, OpenGraph social cards, HTML table extraction, image inspection, executive SVG dashboards and social preview audits.",
    x402scan: "https://www.x402scan.com/server/dd20d26c-0933-4952-b6d5-9ca1d839fbda",
  },
  trustpulse: {
    name: "TrustPulse",
    baseUrl: "https://trustpulse-x402-api.vercel.app",
    summary: "GLEIF legal entity (LEI) verification, security.txt checks, privacy/tracker audits, legal and trust page discovery, transport and email security compliance, vendor compliance dossiers and comparisons.",
    x402scan: "https://www.x402scan.com/server/71e97392-0a4a-47b4-a214-21a154d340dd",
  },
  cloudpulse: {
    name: "CloudPulse",
    baseUrl: "https://cloudpulse-x402-api.vercel.app",
    summary: "BGP/RPKI routing validation, live TLS certificate audits, HTTP/CDN redirect tracing, SPF/DMARC/BIMI/MTA-STS email authentication audits, live cloud provider status aggregation, infrastructure resilience dossiers and benchmarks.",
    x402scan: "https://www.x402scan.com/server/7ceee9cf-446e-441d-9dfd-68ee6bb01ea0",
  },
  dataforge: {
    name: "DataForge",
    baseUrl: "https://dataforge-x402-api.vercel.app",
    summary: "CSV profiling, JSON Schema validation and inference, JWT and X.509 inspection, cron and regex explanation, Markdown audits, dataset quality reports and schema/data diffs.",
    x402scan: "https://www.x402scan.com/server/dd77bd58-9d78-4070-a8b9-cefe1193b74b",
  },
  hirepulse: {
    name: "HirePulse",
    baseUrl: "https://hirepulse-x402-api.vercel.app",
    summary: "Unified Greenhouse, Lever and Ashby job-board data: ATS detection, normalized company jobs, multi-company job search, B2B hiring signals, department breakdowns and competitor hiring comparisons.",
    x402scan: "https://hirepulse-x402-api.vercel.app/.well-known/x402",
  },
  transcriptpulse: {
    name: "TranscriptPulse",
    baseUrl: "https://transcriptpulse-x402-api.vercel.app",
    summary: "YouTube and short-form video intelligence: video metadata, timed transcripts, hook and keyword analysis, batch metadata, channel recent-video feeds and timestamped transcript search.",
    x402scan: "https://transcriptpulse-x402-api.vercel.app/.well-known/x402",
  },
  leadpulse: {
    name: "LeadPulse",
    baseUrl: "https://leadpulse-x402-api.vercel.app",
    summary: "B2B company enrichment: company profiles, 50+ technology tech-stack detection, public contacts, pricing-page summaries, batch enrichment and competitor comparisons.",
    x402scan: "https://leadpulse-x402-api.vercel.app/.well-known/x402",
  },
  shoppulse: {
    name: "ShopPulse",
    baseUrl: "https://shoppulse-x402-api.vercel.app",
    summary: "E-commerce intelligence: store platform detection, live Shopify product catalogs and collections, JSON-LD product extraction, price/discount stats and store comparisons.",
    x402scan: "https://shoppulse-x402-api.vercel.app/.well-known/x402",
  },
  searchpulse: {
    name: "SearchPulse",
    baseUrl: "https://searchpulse-x402-api.vercel.app",
    summary: "SEO & GEO audits: on-page SEO audit, AI-search (GEO) readiness, sitemap analysis, link audits and side-by-side SEO comparisons.",
    x402scan: "https://searchpulse-x402-api.vercel.app/.well-known/x402",
  },
};

export const ENDPOINTS: EndpointDef[] = [
  {
    "service": "agentintel",
    "baseUrl": "https://agentintel-x402-api.vercel.app",
    "path": "/v1/web/markdown",
    "method": "POST",
    "priceUsd": 0.01,
    "description": "Fetch any public URL and return clean Markdown, metadata, OpenGraph, JSON-LD, and links",
    "inputSchema": {
      "type": "object",
      "required": [
        "url"
      ],
      "properties": {
        "url": {
          "type": "string",
          "description": "Public http/https URL to fetch and convert to Markdown"
        },
        "maxChars": {
          "type": "integer",
          "minimum": 500,
          "maximum": 200000,
          "default": 100000
        }
      }
    },
    "example": {
      "url": "https://example.com"
    }
  },
  {
    "service": "agentintel",
    "baseUrl": "https://agentintel-x402-api.vercel.app",
    "path": "/v1/domain/intel",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "Full domain recon: DNS (A/AAAA/MX/NS/TXT/SPF/DMARC), TLS cert, redirect chain, security headers, tech signals, robots/sitemap/llms.txt",
    "inputSchema": {
      "type": "object",
      "required": [
        "domain"
      ],
      "properties": {
        "domain": {
          "type": "string",
          "description": "Domain name or URL to inspect (e.g. example.com)"
        }
      }
    },
    "example": {
      "domain": "example.com"
    }
  },
  {
    "service": "agentintel",
    "baseUrl": "https://agentintel-x402-api.vercel.app",
    "path": "/v1/pdf/extract",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "Fetch a remote public PDF (up to 5MB) and return clean extracted text, page count, and PDF metadata",
    "inputSchema": {
      "type": "object",
      "required": [
        "url"
      ],
      "properties": {
        "url": {
          "type": "string",
          "description": "Public URL pointing to a PDF file"
        },
        "maxChars": {
          "type": "integer",
          "minimum": 500,
          "maximum": 200000,
          "default": 200000
        }
      }
    },
    "example": {
      "url": "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
    }
  },
  {
    "service": "agentintel",
    "baseUrl": "https://agentintel-x402-api.vercel.app",
    "path": "/v1/web/feed",
    "method": "POST",
    "priceUsd": 0.01,
    "description": "Parse any public RSS 2.0, Atom feed, or XML Sitemap into clean structured JSON items",
    "inputSchema": {
      "type": "object",
      "required": [
        "url"
      ],
      "properties": {
        "url": {
          "type": "string",
          "description": "Public RSS, Atom, or XML sitemap URL"
        },
        "limit": {
          "type": "integer",
          "minimum": 1,
          "maximum": 100,
          "default": 50
        }
      }
    },
    "example": {
      "url": "https://hnrss.org/frontpage",
      "limit": 20
    }
  },
  {
    "service": "agentintel",
    "baseUrl": "https://agentintel-x402-api.vercel.app",
    "path": "/v1/web/audit",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "Structured SEO, GEO, and AI-agent-readiness audit (meta tags, headings, JSON-LD, AI crawler rules, llms.txt, scores)",
    "inputSchema": {
      "type": "object",
      "required": [
        "url"
      ],
      "properties": {
        "url": {
          "type": "string",
          "description": "Public URL to audit for SEO and AI-agent readiness"
        }
      }
    },
    "example": {
      "url": "https://example.com"
    }
  },
  {
    "service": "agentintel",
    "baseUrl": "https://agentintel-x402-api.vercel.app",
    "path": "/v1/site/deep-report",
    "method": "POST",
    "priceUsd": 0.5,
    "description": "Premium multi-page site deep report: domain posture (DNS/email security, TLS, security headers, tech), homepage + up to 7 priority internal pages, per-page SEO summaries, aggregate SEO/GEO & AI-agent-readiness scores, prioritized fixes",
    "inputSchema": {
      "type": "object",
      "required": [
        "url"
      ],
      "properties": {
        "url": {
          "type": "string",
          "description": "Public site URL or domain to analyze (e.g. https://example.com)"
        },
        "max_pages": {
          "type": "integer",
          "minimum": 1,
          "maximum": 8,
          "default": 6,
          "description": "Total pages to crawl including the homepage (default 6, max 8)"
        }
      }
    },
    "example": {
      "url": "https://example.com",
      "max_pages": 6
    }
  },
  {
    "service": "agentintel",
    "baseUrl": "https://agentintel-x402-api.vercel.app",
    "path": "/v1/domain/compare",
    "method": "POST",
    "priceUsd": 0.75,
    "description": "Premium competitor comparison of 2-5 domains: side-by-side matrix of SPF/DMARC email security, TLS, security headers, tech stack, SEO & GEO/AI-agent-readiness scores, AI crawler policy, llms.txt/x402 support, latency, plus category winners and summary",
    "inputSchema": {
      "type": "object",
      "required": [
        "domains"
      ],
      "properties": {
        "domains": {
          "type": "array",
          "minItems": 2,
          "maxItems": 5,
          "items": {
            "type": "string"
          },
          "description": "2 to 5 public domains or URLs to compare"
        }
      }
    },
    "example": {
      "domains": [
        "example.com",
        "iana.org"
      ]
    }
  },
  {
    "service": "chainpulse",
    "baseUrl": "https://chainpulse-x402-api.vercel.app",
    "path": "/v1/token/snapshot",
    "method": "POST",
    "priceUsd": 0.01,
    "description": "Live token snapshot: USD price, 5m/1h/6h/24h price changes, total liquidity, 24h volume, FDV/market cap, 24h buy/sell ratio, top 5 DEX pairs (DexScreener)",
    "inputSchema": {
      "type": "object",
      "properties": {
        "address": {
          "type": "string",
          "description": "Token contract address (defaults to Base USDC if neither address nor symbol given)"
        },
        "symbol": {
          "type": "string",
          "description": "Token symbol, used when address is omitted (e.g. USDC, WETH, AERO)"
        },
        "chain": {
          "type": "string",
          "enum": [
            "base",
            "ethereum",
            "arbitrum",
            "solana"
          ],
          "default": "base"
        }
      }
    },
    "example": {
      "chain": "base",
      "address": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
      "symbol": "USDC"
    }
  },
  {
    "service": "chainpulse",
    "baseUrl": "https://chainpulse-x402-api.vercel.app",
    "path": "/v1/defi/yields",
    "method": "POST",
    "priceUsd": 0.01,
    "description": "Top DeFi yield pools from DeFiLlama ranked by risk-adjusted APY, filterable by chain, symbol, stablecoin-only, and minimum TVL",
    "inputSchema": {
      "type": "object",
      "properties": {
        "chain": {
          "type": "string",
          "description": "Chain filter, e.g. base, ethereum, arbitrum, solana (optional)"
        },
        "symbol": {
          "type": "string",
          "description": "Asset symbol filter, e.g. USDC (optional)"
        },
        "stablecoinOnly": {
          "type": "boolean",
          "default": false
        },
        "minTvlUsd": {
          "type": "number",
          "default": 100000
        },
        "limit": {
          "type": "integer",
          "minimum": 1,
          "maximum": 25,
          "default": 10
        }
      }
    },
    "example": {
      "chain": "base",
      "address": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
      "symbol": "USDC"
    }
  },
  {
    "service": "chainpulse",
    "baseUrl": "https://chainpulse-x402-api.vercel.app",
    "path": "/v1/token/security",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "Token security scan (GoPlus + DEX liquidity): honeypot, buy/sell tax, mintable, proxy, ownership risks, holder concentration, safetyScore 0-100, riskLevel, red flags",
    "inputSchema": {
      "type": "object",
      "properties": {
        "address": {
          "type": "string",
          "description": "Token contract address (or pass symbol; defaults to Base USDC)"
        },
        "symbol": {
          "type": "string"
        },
        "chain": {
          "type": "string",
          "enum": [
            "base",
            "ethereum",
            "arbitrum",
            "bsc",
            "polygon"
          ],
          "default": "base"
        }
      }
    },
    "example": {
      "chain": "base",
      "address": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
      "symbol": "USDC"
    }
  },
  {
    "service": "chainpulse",
    "baseUrl": "https://chainpulse-x402-api.vercel.app",
    "path": "/v1/wallet/profile",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "Multi-chain wallet/contract profile: isContract, tx count, native ETH balance, USDC balance, USD estimate per chain (Base, Ethereum, Arbitrum), activity tier, live Base gas price",
    "inputSchema": {
      "type": "object",
      "properties": {
        "address": {
          "type": "string",
          "description": "EVM wallet or contract address (defaults to Base USDC)"
        },
        "chains": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "base",
              "ethereum",
              "arbitrum"
            ]
          },
          "default": [
            "base",
            "ethereum",
            "arbitrum"
          ]
        },
        "chain": {
          "type": "string",
          "description": "Single-chain alias for chains"
        }
      }
    },
    "example": {
      "chain": "base",
      "address": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
      "symbol": "USDC"
    }
  },
  {
    "service": "chainpulse",
    "baseUrl": "https://chainpulse-x402-api.vercel.app",
    "path": "/v1/base/trending",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "Trending DEX pools (GeckoTerminal) on Base or other chains: price, 1h/24h change, 24h volume, liquidity, buys/sells, low-liquidity and risk warning flags",
    "inputSchema": {
      "type": "object",
      "properties": {
        "chain": {
          "type": "string",
          "enum": [
            "base",
            "ethereum",
            "solana",
            "arbitrum"
          ],
          "default": "base"
        },
        "limit": {
          "type": "integer",
          "minimum": 1,
          "maximum": 20,
          "default": 10
        }
      }
    },
    "example": {
      "chain": "base",
      "address": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
      "symbol": "USDC"
    }
  },
  {
    "service": "chainpulse",
    "baseUrl": "https://chainpulse-x402-api.vercel.app",
    "path": "/v1/token/due-diligence",
    "method": "POST",
    "priceUsd": 0.5,
    "description": "Premium institutional-style token due diligence: GoPlus security audit + multi-pair DEX liquidity/volume + GeckoTerminal pool metrics + on-chain bytecode/supply checks, with overallScore, verdict, strengths, red flags, executive summary",
    "inputSchema": {
      "type": "object",
      "properties": {
        "address": {
          "type": "string",
          "description": "Token contract address (or pass symbol; defaults to Base USDC)"
        },
        "symbol": {
          "type": "string"
        },
        "chain": {
          "type": "string",
          "enum": [
            "base",
            "ethereum",
            "arbitrum"
          ],
          "default": "base"
        }
      }
    },
    "example": {
      "address": "0x4200000000000000000000000000000000000006",
      "chain": "base"
    }
  },
  {
    "service": "chainpulse",
    "baseUrl": "https://chainpulse-x402-api.vercel.app",
    "path": "/v1/token/compare",
    "method": "POST",
    "priceUsd": 0.75,
    "description": "Premium side-by-side comparison of 2-5 tokens: snapshot + security audit each, comparison matrix, category winners (safest, mostLiquid, highestVolume24h, bestBuyPressure, overallLeader)",
    "inputSchema": {
      "type": "object",
      "properties": {
        "tokens": {
          "type": "array",
          "minItems": 2,
          "maxItems": 5,
          "description": "2 to 5 tokens, as objects {address?, symbol?, chain?} or strings (addresses/symbols, default chain base)",
          "items": {
            "oneOf": [
              {
                "type": "string"
              },
              {
                "type": "object",
                "properties": {
                  "address": {
                    "type": "string"
                  },
                  "symbol": {
                    "type": "string"
                  },
                  "chain": {
                    "type": "string"
                  }
                }
              }
            ]
          }
        }
      }
    },
    "example": {
      "tokens": [
        {
          "address": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
          "chain": "base"
        },
        {
          "address": "0x4200000000000000000000000000000000000006",
          "chain": "base"
        }
      ]
    }
  },
  {
    "service": "devintel",
    "baseUrl": "https://devintel-x402-api.vercel.app",
    "path": "/v1/npm/audit",
    "method": "POST",
    "priceUsd": 0.01,
    "description": "npm package health audit: latest version, weekly downloads, license, maintainer count, last publish date, days since publish, dependency count, live OSV.dev CVE list, 0-100 health score",
    "inputSchema": {
      "type": "object",
      "properties": {
        "package": {
          "type": "string",
          "default": "express",
          "description": "npm package name (scoped names allowed)"
        },
        "version": {
          "type": "string",
          "description": "Specific version to check for vulnerabilities (defaults to latest)"
        }
      }
    },
    "example": {
      "package": "express"
    }
  },
  {
    "service": "devintel",
    "baseUrl": "https://devintel-x402-api.vercel.app",
    "path": "/v1/pypi/audit",
    "method": "POST",
    "priceUsd": 0.01,
    "description": "PyPI package health audit: latest version, summary, license, requires_python, release count, last release date, days since publish, live OSV.dev CVE list, 0-100 health score",
    "inputSchema": {
      "type": "object",
      "properties": {
        "package": {
          "type": "string",
          "default": "requests"
        },
        "version": {
          "type": "string",
          "description": "Specific version to check (defaults to latest)"
        },
        "ecosystem": {
          "type": "string",
          "description": "Optional; if not PyPI and the package is not on PyPI, falls back to 'requests'"
        }
      }
    },
    "example": {
      "package": "requests"
    }
  },
  {
    "service": "devintel",
    "baseUrl": "https://devintel-x402-api.vercel.app",
    "path": "/v1/cve/scan",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "CVE vulnerability scan via OSV.dev for npm, PyPI, Go, crates.io, Maven packages: total vulnerabilities, severity breakdown, top CVEs (ID, summary, aliases, fixed versions, references), recommended upgrade version",
    "inputSchema": {
      "type": "object",
      "properties": {
        "package": {
          "type": "string",
          "default": "express"
        },
        "ecosystem": {
          "type": "string",
          "enum": [
            "npm",
            "PyPI",
            "Go",
            "crates.io",
            "Maven"
          ],
          "default": "npm"
        },
        "version": {
          "type": "string",
          "description": "Defaults to the latest published version"
        }
      }
    },
    "example": {
      "package": "express",
      "ecosystem": "npm"
    }
  },
  {
    "service": "devintel",
    "baseUrl": "https://devintel-x402-api.vercel.app",
    "path": "/v1/github/repo-intel",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "GitHub repository due diligence: stars, forks, open issues, watchers, language, license, archived flag, last push, latest release, OpenSSF Scorecard overall score and checks, 0-100 maintenance/trust score",
    "inputSchema": {
      "type": "object",
      "properties": {
        "repo": {
          "type": "string",
          "default": "expressjs/express",
          "description": "'owner/repo' or GitHub URL"
        }
      }
    },
    "example": {
      "repo": "expressjs/express"
    }
  },
  {
    "service": "devintel",
    "baseUrl": "https://devintel-x402-api.vercel.app",
    "path": "/v1/domain/subdomains",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "Passive subdomain / attack-surface discovery from public Certificate Transparency logs (crt.sh with Cert Spotter and DNS fallback): unique subdomains, certificate issuers, earliest/latest certificate dates, source flag",
    "inputSchema": {
      "type": "object",
      "properties": {
        "domain": {
          "type": "string",
          "default": "vercel.com"
        },
        "limit": {
          "type": "integer",
          "minimum": 1,
          "maximum": 200,
          "default": 50
        }
      }
    },
    "example": {
      "domain": "vercel.com",
      "limit": 50
    }
  },
  {
    "service": "devintel",
    "baseUrl": "https://devintel-x402-api.vercel.app",
    "path": "/v1/stack/security-report",
    "method": "POST",
    "priceUsd": 0.5,
    "description": "Premium supply-chain security report for 1-30 packages (OSV.dev batch + registry metadata): total CVEs, vulnerable packages, stale/abandoned warnings, 0-100 supply-chain score, risk level, prioritized remediation",
    "inputSchema": {
      "type": "object",
      "properties": {
        "packages": {
          "type": "array",
          "minItems": 1,
          "maxItems": 30,
          "description": "Defaults to a sample 3-package stack",
          "items": {
            "oneOf": [
              {
                "type": "string"
              },
              {
                "type": "object",
                "properties": {
                  "package": {
                    "type": "string"
                  },
                  "ecosystem": {
                    "type": "string",
                    "enum": [
                      "npm",
                      "PyPI",
                      "Go",
                      "crates.io",
                      "Maven"
                    ]
                  },
                  "version": {
                    "type": "string"
                  }
                }
              }
            ]
          }
        }
      }
    },
    "example": {
      "packages": [
        {
          "package": "express",
          "ecosystem": "npm"
        },
        {
          "package": "lodash",
          "ecosystem": "npm",
          "version": "4.17.20"
        },
        {
          "package": "requests",
          "ecosystem": "PyPI"
        }
      ]
    }
  },
  {
    "service": "devintel",
    "baseUrl": "https://devintel-x402-api.vercel.app",
    "path": "/v1/github/compare",
    "method": "POST",
    "priceUsd": 0.75,
    "description": "Premium side-by-side comparison of 2-5 GitHub repositories: repo intel + OpenSSF Scorecard each, comparison matrix, category winners (mostPopular, mostActive, mostSecure, overallLeader)",
    "inputSchema": {
      "type": "object",
      "properties": {
        "repos": {
          "type": "array",
          "minItems": 2,
          "maxItems": 5,
          "items": {
            "type": "string"
          },
          "description": "'owner/repo' strings"
        }
      }
    },
    "example": {
      "repos": [
        "expressjs/express",
        "fastify/fastify"
      ]
    }
  },
  {
    "service": "finpulse",
    "baseUrl": "https://finpulse-x402-api.vercel.app",
    "path": "/v1/stock/quote",
    "method": "POST",
    "priceUsd": 0.01,
    "description": "Live stock/ETF/crypto quote via Yahoo Finance: price, previous close, daily change %, day and 52-week high/low, volume, average volume, period return %, recent daily OHLC bars",
    "inputSchema": {
      "type": "object",
      "properties": {
        "ticker": {
          "type": "string",
          "default": "AAPL",
          "description": "Ticker symbol, e.g. AAPL, SPY, BTC-USD, BRK-B"
        },
        "range": {
          "type": "string",
          "enum": [
            "1d",
            "5d",
            "1mo",
            "3mo",
            "1y"
          ],
          "default": "1mo"
        }
      }
    },
    "example": {
      "ticker": "AAPL"
    }
  },
  {
    "service": "finpulse",
    "baseUrl": "https://finpulse-x402-api.vercel.app",
    "path": "/v1/fx/rates",
    "method": "POST",
    "priceUsd": 0.01,
    "description": "Live FX rates (ECB reference rates via Frankfurter, open.er-api.com fallback): base currency, date, conversion rates, converted amounts and inverse rates for target currencies",
    "inputSchema": {
      "type": "object",
      "properties": {
        "base": {
          "type": "string",
          "default": "USD",
          "description": "3-letter ISO currency code"
        },
        "targets": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "default": [
            "EUR",
            "GBP",
            "JPY",
            "CHF",
            "CAD",
            "RON",
            "HUF"
          ]
        },
        "amount": {
          "type": "number",
          "default": 1
        }
      }
    },
    "example": {
      "base": "USD"
    }
  },
  {
    "service": "finpulse",
    "baseUrl": "https://finpulse-x402-api.vercel.app",
    "path": "/v1/sec/filings",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "SEC EDGAR company filings: company name, CIK, SIC/industry, fiscal year end, recent filings filtered by form (10-K, 10-Q, 8-K, ...) with filing date, report date, accession number, description and direct EDGAR URLs",
    "inputSchema": {
      "type": "object",
      "properties": {
        "ticker": {
          "type": "string",
          "default": "AAPL"
        },
        "forms": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "default": [
            "10-K",
            "10-Q",
            "8-K"
          ]
        },
        "limit": {
          "type": "integer",
          "minimum": 1,
          "maximum": 50,
          "default": 10
        }
      }
    },
    "example": {
      "ticker": "AAPL"
    }
  },
  {
    "service": "finpulse",
    "baseUrl": "https://finpulse-x402-api.vercel.app",
    "path": "/v1/macro/country",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "World Bank macro snapshot for a country (ISO-2 or ISO-3): latest GDP (current USD), GDP growth %, inflation (CPI %), unemployment %, population, GDP per capita, observation years and 5-year history",
    "inputSchema": {
      "type": "object",
      "properties": {
        "country": {
          "type": "string",
          "default": "US",
          "description": "ISO-2 or ISO-3 country code"
        }
      }
    },
    "example": {
      "country": "US"
    }
  },
  {
    "service": "finpulse",
    "baseUrl": "https://finpulse-x402-api.vercel.app",
    "path": "/v1/market/movers",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "Live market movers across benchmarks, mega-caps and crypto (or a custom watchlist): daily % change per ticker, top gainers, top losers, and market breadth (advancers/decliners, average change, mood)",
    "inputSchema": {
      "type": "object",
      "properties": {
        "watchlist": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "maxItems": 25,
          "default": [
            "SPY",
            "QQQ",
            "DIA",
            "IWM",
            "NVDA",
            "AAPL",
            "MSFT",
            "GOOGL",
            "AMZN",
            "META",
            "TSLA",
            "BTC-USD",
            "ETH-USD"
          ]
        }
      }
    },
    "example": {
      "watchlist": [
        "SPY",
        "QQQ",
        "DIA",
        "IWM",
        "NVDA",
        "AAPL",
        "MSFT",
        "GOOGL",
        "AMZN",
        "META",
        "TSLA",
        "BTC-USD",
        "ETH-USD"
      ]
    }
  },
  {
    "service": "finpulse",
    "baseUrl": "https://finpulse-x402-api.vercel.app",
    "path": "/v1/company/brief",
    "method": "POST",
    "priceUsd": 0.5,
    "description": "Institutional-style company brief: 1-year price analytics (return, annualized volatility, max drawdown, SMA50/200 trend), SEC EDGAR profile and latest 10-K/10-Q/8-K filings, XBRL fundamentals (revenue, net income, assets, cash, shares outstanding, margins, estimated market cap, P/S, P/E) and an executive summary",
    "inputSchema": {
      "type": "object",
      "properties": {
        "ticker": {
          "type": "string",
          "default": "AAPL"
        }
      }
    },
    "example": {
      "ticker": "AAPL"
    }
  },
  {
    "service": "finpulse",
    "baseUrl": "https://finpulse-x402-api.vercel.app",
    "path": "/v1/stocks/compare",
    "method": "POST",
    "priceUsd": 0.75,
    "description": "Side-by-side comparison of 2-5 stocks: period return, annualized volatility, max drawdown, latest price, daily change and SEC filing freshness, plus category winners (bestReturn, lowestVolatility, smallestDrawdown, overallLeader)",
    "inputSchema": {
      "type": "object",
      "properties": {
        "tickers": {
          "type": "array",
          "minItems": 2,
          "maxItems": 5,
          "items": {
            "type": "string"
          },
          "default": [
            "AAPL",
            "MSFT",
            "NVDA"
          ]
        },
        "range": {
          "type": "string",
          "enum": [
            "1mo",
            "3mo",
            "6mo",
            "1y"
          ],
          "default": "3mo"
        }
      }
    },
    "example": {
      "tickers": [
        "AAPL",
        "MSFT",
        "NVDA"
      ],
      "range": "3mo"
    }
  },
  {
    "service": "georeach",
    "baseUrl": "https://georeach-x402-api.vercel.app",
    "path": "/v1/email/verify",
    "method": "POST",
    "priceUsd": 0.01,
    "description": "Email deliverability & lead-quality check: RFC syntax validation, role-based prefix detection, free vs corporate provider, disposable-domain check, live MX lookup with mail provider detection (Google Workspace, Microsoft 365, Proton, Fastmail, Zoho, Cloudflare, AWS SES), SPF & DMARC presence, 0-100 lead quality score",
    "inputSchema": {
      "type": "object",
      "properties": {
        "email": {
          "type": "string",
          "default": "hello@vercel.com",
          "description": "Email address to verify (DNS- and rule-based; no SMTP probe)"
        }
      }
    },
    "example": {
      "email": "hello@vercel.com"
    }
  },
  {
    "service": "georeach",
    "baseUrl": "https://georeach-x402-api.vercel.app",
    "path": "/v1/weather/forecast",
    "method": "POST",
    "priceUsd": 0.01,
    "description": "Live weather & air quality for a city or coordinates (Open-Meteo): resolved city/country/coords/timezone, current temperature, feels-like, humidity, wind and weather condition, 1-7 day daily min/max, precipitation, UV and wind forecast, current European & US AQI, PM2.5, PM10",
    "inputSchema": {
      "type": "object",
      "properties": {
        "city": {
          "type": "string",
          "default": "London"
        },
        "latitude": {
          "type": "number",
          "description": "Used when no city is given"
        },
        "longitude": {
          "type": "number"
        },
        "days": {
          "type": "integer",
          "minimum": 1,
          "maximum": 7,
          "default": 5
        }
      }
    },
    "example": {
      "city": "London"
    }
  },
  {
    "service": "georeach",
    "baseUrl": "https://georeach-x402-api.vercel.app",
    "path": "/v1/ip/intel",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "Public IP intelligence: geolocation (country, region, city, lat/lon, timezone), ASN, ISP/org, reverse DNS hostnames, RDAP network name/handle/CIDR/registry, and cloud/hosting provider signal. Private/reserved IPs are rejected",
    "inputSchema": {
      "type": "object",
      "properties": {
        "ip": {
          "type": "string",
          "default": "1.1.1.1",
          "description": "Public IPv4 or IPv6 address"
        }
      }
    },
    "example": {
      "ip": "1.1.1.1"
    }
  },
  {
    "service": "georeach",
    "baseUrl": "https://georeach-x402-api.vercel.app",
    "path": "/v1/country/profile",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "Country & compliance profile by ISO-2, ISO-3 or name: official name, region/subregion, capital, population, currencies, languages, calling code, timezones, EU/EEA/UN membership, GDPR applicability, top-level domains, borders, and next 5 public holidays",
    "inputSchema": {
      "type": "object",
      "properties": {
        "country": {
          "type": "string",
          "default": "GB",
          "description": "ISO-2, ISO-3 code or country name"
        }
      }
    },
    "example": {
      "country": "GB"
    }
  },
  {
    "service": "georeach",
    "baseUrl": "https://georeach-x402-api.vercel.app",
    "path": "/v1/company/enrich",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "B2B company enrichment from a domain: homepage metadata/OpenGraph/JSON-LD Organization schema, social profiles (X/Twitter, LinkedIn, GitHub, YouTube, Facebook, Instagram), emails found, MX mail provider, SPF/DMARC posture, RDAP registration date/age/registrar, profile completeness score",
    "inputSchema": {
      "type": "object",
      "properties": {
        "domain": {
          "type": "string",
          "default": "vercel.com",
          "description": "Company domain or URL"
        }
      }
    },
    "example": {
      "domain": "vercel.com"
    }
  },
  {
    "service": "georeach",
    "baseUrl": "https://georeach-x402-api.vercel.app",
    "path": "/v1/leads/enrich-batch",
    "method": "POST",
    "priceUsd": 0.5,
    "description": "Premium batch B2B lead enrichment for up to 15 leads: per-lead email deliverability, corporate vs free/disposable classification, mail stack (MX provider, SPF, DMARC), company homepage/social/registration enrichment, lead scores, breakdown, and prioritized outreach list",
    "inputSchema": {
      "type": "object",
      "properties": {
        "leads": {
          "type": "array",
          "minItems": 1,
          "maxItems": 15,
          "description": "Defaults to 3 sample corporate leads",
          "items": {
            "oneOf": [
              {
                "type": "string"
              },
              {
                "type": "object",
                "properties": {
                  "email": {
                    "type": "string"
                  },
                  "domain": {
                    "type": "string"
                  }
                }
              }
            ]
          }
        }
      }
    },
    "example": {
      "leads": [
        {
          "email": "hello@vercel.com",
          "domain": "vercel.com"
        },
        {
          "email": "press@stripe.com",
          "domain": "stripe.com"
        },
        {
          "email": "support@github.com",
          "domain": "github.com"
        }
      ]
    }
  },
  {
    "service": "georeach",
    "baseUrl": "https://georeach-x402-api.vercel.app",
    "path": "/v1/locations/compare",
    "method": "POST",
    "priceUsd": 0.75,
    "description": "Premium side-by-side comparison of 2-5 cities: live weather, 5-day forecast and rain risk, air quality (AQI/PM2.5), country currency/calling code/EU membership, upcoming public holidays, weather comfort scores, and category winners (bestWeather, cleanestAir, warmest, coolest, driestOutlook)",
    "inputSchema": {
      "type": "object",
      "properties": {
        "cities": {
          "type": "array",
          "minItems": 2,
          "maxItems": 5,
          "items": {
            "type": "string"
          },
          "default": [
            "London",
            "Austin",
            "Tokyo"
          ]
        }
      }
    },
    "example": {
      "cities": [
        "London",
        "Austin",
        "Tokyo"
      ]
    }
  },
  {
    "service": "sciintel",
    "baseUrl": "https://sciintel-x402-api.vercel.app",
    "path": "/v1/arxiv/search",
    "method": "POST",
    "priceUsd": 0.01,
    "description": "arXiv paper search: structured papers with arXiv ID, title, authors, published/updated dates, categories, clean abstract, PDF URL and abstract-page URL (relevance or newest first)",
    "inputSchema": {
      "type": "object",
      "properties": {
        "query": {
          "type": "string",
          "default": "large language model agents"
        },
        "limit": {
          "type": "integer",
          "minimum": 1,
          "maximum": 25,
          "default": 10
        },
        "sortBy": {
          "type": "string",
          "enum": [
            "relevance",
            "submittedDate"
          ],
          "default": "relevance"
        }
      }
    },
    "example": {
      "query": "large language model agents"
    }
  },
  {
    "service": "sciintel",
    "baseUrl": "https://sciintel-x402-api.vercel.app",
    "path": "/v1/wiki/brief",
    "method": "POST",
    "priceUsd": 0.01,
    "description": "Wikipedia entity brief: canonical title, description, clean extract, Wikidata ID, thumbnail URL, page URL, last modified, and related topics (with search fallback for misspellings)",
    "inputSchema": {
      "type": "object",
      "properties": {
        "topic": {
          "type": "string",
          "default": "Artificial intelligence"
        },
        "lang": {
          "type": "string",
          "default": "en",
          "description": "Wikipedia language code"
        }
      }
    },
    "example": {
      "topic": "Artificial intelligence"
    }
  },
  {
    "service": "sciintel",
    "baseUrl": "https://sciintel-x402-api.vercel.app",
    "path": "/v1/doi/resolve",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "DOI resolver via Crossref + OpenAlex: title, authors, journal/venue, year, citation count, open-access status and PDF URL, abstract, topics/concepts, BibTeX and APA citation",
    "inputSchema": {
      "type": "object",
      "properties": {
        "doi": {
          "type": "string",
          "default": "10.1038/nature14539",
          "description": "DOI, doi.org URL, or doi: prefix"
        }
      }
    },
    "example": {
      "doi": "10.1038/nature14539"
    }
  },
  {
    "service": "sciintel",
    "baseUrl": "https://sciintel-x402-api.vercel.app",
    "path": "/v1/pubmed/search",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "PubMed biomedical literature search via NCBI E-utilities: PMIDs, titles, authors, journal, publication date, DOI, PMC ID, and PubMed URLs",
    "inputSchema": {
      "type": "object",
      "properties": {
        "query": {
          "type": "string",
          "default": "CRISPR gene editing"
        },
        "limit": {
          "type": "integer",
          "minimum": 1,
          "maximum": 20,
          "default": 10
        }
      }
    },
    "example": {
      "query": "large language model agents"
    }
  },
  {
    "service": "sciintel",
    "baseUrl": "https://sciintel-x402-api.vercel.app",
    "path": "/v1/hn/pulse",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "Hacker News live tech pulse: top or searched stories with title, URL, HN discussion URL, points, comment count, author, timestamp, and engagement velocity",
    "inputSchema": {
      "type": "object",
      "properties": {
        "query": {
          "type": "string",
          "default": "AI agents"
        },
        "mode": {
          "type": "string",
          "enum": [
            "top",
            "search"
          ]
        },
        "limit": {
          "type": "integer",
          "minimum": 1,
          "maximum": 30,
          "default": 15
        }
      }
    },
    "example": {
      "query": "large language model agents"
    }
  },
  {
    "service": "sciintel",
    "baseUrl": "https://sciintel-x402-api.vercel.app",
    "path": "/v1/research/literature-review",
    "method": "POST",
    "priceUsd": 0.5,
    "description": "Premium multi-source literature review: OpenAlex most-cited foundational papers + newest arXiv preprints + Wikipedia overview + Hacker News industry discussions, deduplicated by DOI/title, with citation stats, open-access PDFs, and key themes",
    "inputSchema": {
      "type": "object",
      "properties": {
        "query": {
          "type": "string",
          "default": "autonomous AI agents"
        },
        "limit": {
          "type": "integer",
          "minimum": 3,
          "maximum": 20,
          "default": 10
        }
      }
    },
    "example": {
      "query": "autonomous AI agents",
      "limit": 10
    }
  },
  {
    "service": "sciintel",
    "baseUrl": "https://sciintel-x402-api.vercel.app",
    "path": "/v1/research/compare-topics",
    "method": "POST",
    "priceUsd": 0.75,
    "description": "Premium side-by-side comparison of 2-5 research/tech topics: OpenAlex publication & citation volume, arXiv 30-day submission velocity, Hacker News builder buzz, momentum scores and category winners (mostCited, fastestGrowingArxiv, mostDiscussedHN, overallMomentumLeader)",
    "inputSchema": {
      "type": "object",
      "properties": {
        "topics": {
          "type": "array",
          "minItems": 2,
          "maxItems": 5,
          "items": {
            "type": "string"
          }
        }
      }
    },
    "example": {
      "topics": [
        "retrieval augmented generation",
        "model context protocol",
        "AI agents"
      ]
    }
  },
  {
    "service": "mediaforge",
    "baseUrl": "https://mediaforge-x402-api.vercel.app",
    "path": "/v1/qr/generate",
    "method": "POST",
    "priceUsd": 0.01,
    "description": "QR code generator: crisp SVG + PNG data URI, QR version, module count, size and colors for any text or URL (up to 2000 chars)",
    "inputSchema": {
      "type": "object",
      "properties": {
        "text": {
          "type": "string",
          "default": "https://rolenod.com"
        },
        "size": {
          "type": "integer",
          "default": 256,
          "minimum": 64,
          "maximum": 2048
        },
        "darkColor": {
          "type": "string",
          "default": "#000000"
        },
        "lightColor": {
          "type": "string",
          "default": "#ffffff"
        },
        "errorCorrection": {
          "type": "string",
          "enum": [
            "L",
            "M",
            "Q",
            "H"
          ],
          "default": "M"
        }
      }
    },
    "example": {
      "text": "https://rolenod.com"
    }
  },
  {
    "service": "mediaforge",
    "baseUrl": "https://mediaforge-x402-api.vercel.app",
    "path": "/v1/chart/svg",
    "method": "POST",
    "priceUsd": 0.01,
    "description": "Deterministic SVG chart renderer (bar, line, donut) with axes, gridlines, value labels and legend; returns SVG, data URI and summary stats (min, max, mean, median, sum, trend %)",
    "inputSchema": {
      "type": "object",
      "properties": {
        "type": {
          "type": "string",
          "enum": [
            "bar",
            "line",
            "donut"
          ],
          "default": "bar"
        },
        "title": {
          "type": "string",
          "default": "Q4 Revenue"
        },
        "labels": {
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        "values": {
          "type": "array",
          "items": {
            "type": "number"
          },
          "description": "Defaults to sample Q1-Q4 values"
        },
        "theme": {
          "type": "string",
          "enum": [
            "dark",
            "light"
          ],
          "default": "dark"
        },
        "width": {
          "type": "integer",
          "default": 800
        },
        "height": {
          "type": "integer",
          "default": 450
        }
      }
    },
    "example": {
      "title": "Q4 Revenue"
    }
  },
  {
    "service": "mediaforge",
    "baseUrl": "https://mediaforge-x402-api.vercel.app",
    "path": "/v1/og/card",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "1200x630 OpenGraph / Twitter social share card as clean SVG + data URI, with title, subtitle, badge, brand and dark/light/gradient themes",
    "inputSchema": {
      "type": "object",
      "properties": {
        "title": {
          "type": "string",
          "default": "Q4 Revenue"
        },
        "subtitle": {
          "type": "string"
        },
        "badge": {
          "type": "string",
          "default": "MediaForge"
        },
        "brand": {
          "type": "string",
          "default": "rolenod.com"
        },
        "theme": {
          "type": "string",
          "enum": [
            "dark",
            "light",
            "gradient"
          ],
          "default": "dark"
        }
      }
    },
    "example": {
      "title": "Q4 Revenue"
    }
  },
  {
    "service": "mediaforge",
    "baseUrl": "https://mediaforge-x402-api.vercel.app",
    "path": "/v1/web/tables",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "SSRF-safe HTML table extractor: parses <table> elements from any URL into {headers, rows, rowCount, csv} JSON plus ready-to-use CSV strings",
    "inputSchema": {
      "type": "object",
      "properties": {
        "url": {
          "type": "string",
          "default": "https://en.wikipedia.org/wiki/List_of_countries_by_GDP_(nominal)"
        },
        "maxTables": {
          "type": "integer",
          "default": 5,
          "maximum": 20
        },
        "maxRows": {
          "type": "integer",
          "default": 50,
          "maximum": 500
        }
      }
    },
    "example": {
      "url": "https://en.wikipedia.org/wiki/List_of_countries_by_GDP_(nominal)"
    }
  },
  {
    "service": "mediaforge",
    "baseUrl": "https://mediaforge-x402-api.vercel.app",
    "path": "/v1/image/inspect",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "SSRF-safe remote image inspector (max 5 MB): detects format from magic bytes (PNG, JPEG, GIF, WebP, SVG, BMP, AVIF), exact width x height, aspect ratio, file size, content-type, cache headers and SHA-256",
    "inputSchema": {
      "type": "object",
      "properties": {
        "imageUrl": {
          "type": "string",
          "default": "https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_272x92dp.png"
        }
      }
    },
    "example": {
      "imageUrl": "https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_272x92dp.png"
    }
  },
  {
    "service": "mediaforge",
    "baseUrl": "https://mediaforge-x402-api.vercel.app",
    "path": "/v1/report/dashboard-svg",
    "method": "POST",
    "priceUsd": 0.5,
    "description": "Premium executive dashboard: KPI cards plus up to 4 synchronized SVG charts composed into one 1200x800 SVG + data URI, with structured metrics rollup",
    "inputSchema": {
      "type": "object",
      "properties": {
        "title": {
          "type": "string"
        },
        "kpis": {
          "type": "array",
          "maxItems": 6,
          "items": {
            "type": "object",
            "properties": {
              "label": {
                "type": "string"
              },
              "value": {
                "type": "string"
              },
              "delta": {
                "type": "string"
              }
            }
          }
        },
        "charts": {
          "type": "array",
          "maxItems": 4,
          "items": {
            "type": "object",
            "properties": {
              "type": {
                "type": "string",
                "enum": [
                  "bar",
                  "line",
                  "donut"
                ]
              },
              "title": {
                "type": "string"
              },
              "labels": {
                "type": "array",
                "items": {
                  "type": "string"
                }
              },
              "values": {
                "type": "array",
                "items": {
                  "type": "number"
                }
              }
            }
          }
        },
        "theme": {
          "type": "string",
          "enum": [
            "dark",
            "light"
          ],
          "default": "dark"
        }
      }
    },
    "example": {
      "title": "Executive Dashboard — Q4 Overview",
      "kpis": [
        {
          "label": "Revenue",
          "value": "$1.24M",
          "delta": "+12.4%"
        },
        {
          "label": "Active users",
          "value": "48,210",
          "delta": "+5.1%"
        }
      ],
      "charts": [
        {
          "type": "bar",
          "title": "Revenue by Quarter",
          "labels": [
            "Q1",
            "Q2",
            "Q3",
            "Q4"
          ],
          "values": [
            120,
            185,
            160,
            240
          ]
        }
      ],
      "theme": "dark"
    }
  },
  {
    "service": "mediaforge",
    "baseUrl": "https://mediaforge-x402-api.vercel.app",
    "path": "/v1/brand/og-audit",
    "method": "POST",
    "priceUsd": 0.75,
    "description": "Premium social preview audit of 2-5 URLs: OpenGraph/Twitter metadata, live og:image fetch with real dimensions/size/status, 0-100 visual social readiness score, ranked fixes and category winners",
    "inputSchema": {
      "type": "object",
      "properties": {
        "urls": {
          "type": "array",
          "minItems": 2,
          "maxItems": 5,
          "items": {
            "type": "string"
          },
          "description": "Defaults to [\"https://vercel.com\",\"https://stripe.com\"]"
        }
      }
    },
    "example": {
      "urls": [
        "https://vercel.com",
        "https://stripe.com"
      ]
    }
  },
  {
    "service": "trustpulse",
    "baseUrl": "https://trustpulse-x402-api.vercel.app",
    "path": "/v1/entity/lei",
    "method": "POST",
    "priceUsd": 0.01,
    "description": "GLEIF legal entity (LEI) verification: 20-character LEI code, legal name, entity status (ACTIVE/INACTIVE), registration status, jurisdiction, headquarters country/city, registration authority, initial registration and next renewal dates, ranked matches",
    "inputSchema": {
      "type": "object",
      "properties": {
        "company": {
          "type": "string",
          "default": "Stripe",
          "description": "Company / legal name to search in the GLEIF Global LEI Index"
        },
        "lei": {
          "type": "string",
          "description": "Optional 20-character LEI for exact lookup (takes precedence over company)"
        },
        "limit": {
          "type": "integer",
          "default": 5,
          "minimum": 1,
          "maximum": 20
        }
      }
    },
    "example": {
      "company": "Stripe"
    }
  },
  {
    "service": "trustpulse",
    "baseUrl": "https://trustpulse-x402-api.vercel.app",
    "path": "/v1/site/security-txt",
    "method": "POST",
    "priceUsd": 0.01,
    "description": "RFC 9116 security.txt check: fetches /.well-known/security.txt and /security.txt, parses Contact, Expires (and whether expired), Encryption, Acknowledgments, Policy, Canonical, Hiring, and returns an RFC 9116 compliance score (0-100)",
    "inputSchema": {
      "type": "object",
      "properties": {
        "domain": {
          "type": "string",
          "default": "stripe.com"
        }
      }
    },
    "example": {
      "domain": "stripe.com"
    }
  },
  {
    "service": "trustpulse",
    "baseUrl": "https://trustpulse-x402-api.vercel.app",
    "path": "/v1/site/trackers",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "Privacy & tracker footprint audit (SSRF-safe homepage fetch): detects analytics, ad-tech, session-replay, chat/CRM and consent-management platforms (Google Analytics/GTM, Meta Pixel, TikTok, LinkedIn Insight, Segment, PostHog, Mixpanel, Hotjar, FullStory, Intercom, HubSpot, OneTrust, Cookiebot, ...), third-party hosts, Set-Cookie flags (Secure, HttpOnly, SameSite), tracker footprint and privacy scores (0-100)",
    "inputSchema": {
      "type": "object",
      "properties": {
        "url": {
          "type": "string",
          "default": "https://stripe.com"
        },
        "domain": {
          "type": "string"
        }
      }
    },
    "example": {
      "domain": "stripe.com",
      "url": "https://stripe.com"
    }
  },
  {
    "service": "trustpulse",
    "baseUrl": "https://trustpulse-x402-api.vercel.app",
    "path": "/v1/site/legal-pages",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "Legal & trust page discovery: finds live privacy policy, terms, DPA, trust/security and cookie pages via homepage footer links and common paths, checks HTTP status, detects GDPR/CCPA/SOC 2/ISO 27001/DPO/subprocessor signals, legal-transparency score (0-100)",
    "inputSchema": {
      "type": "object",
      "properties": {
        "domain": {
          "type": "string",
          "default": "stripe.com"
        }
      }
    },
    "example": {
      "domain": "stripe.com"
    }
  },
  {
    "service": "trustpulse",
    "baseUrl": "https://trustpulse-x402-api.vercel.app",
    "path": "/v1/site/compliance-headers",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "Transport & email security compliance: HTTPS redirect, HSTS (max-age, includeSubDomains, preload), CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, DNS CAA, DNSSEC, MX, SPF and DMARC (with DNS-over-HTTPS fallback), 0-100 compliance score and grade A+ to F",
    "inputSchema": {
      "type": "object",
      "properties": {
        "domain": {
          "type": "string",
          "default": "stripe.com"
        }
      }
    },
    "example": {
      "domain": "stripe.com"
    }
  },
  {
    "service": "trustpulse",
    "baseUrl": "https://trustpulse-x402-api.vercel.app",
    "path": "/v1/vendor/compliance-dossier",
    "method": "POST",
    "priceUsd": 0.5,
    "description": "Full B2B procurement compliance dossier: GLEIF LEI verification + RFC 9116 security.txt + legal/trust pages + tracker/cookie audit + transport/email security in parallel, synthesized into an overall vendor trust score (0-100), risk tier (low/medium/high), passing controls and compliance gaps",
    "inputSchema": {
      "type": "object",
      "properties": {
        "domain": {
          "type": "string",
          "default": "stripe.com"
        },
        "company": {
          "type": "string",
          "default": "Stripe"
        }
      }
    },
    "example": {
      "domain": "stripe.com",
      "company": "Stripe"
    }
  },
  {
    "service": "trustpulse",
    "baseUrl": "https://trustpulse-x402-api.vercel.app",
    "path": "/v1/vendors/compare",
    "method": "POST",
    "priceUsd": 0.75,
    "description": "Side-by-side vendor compliance comparison of 2-5 vendors: compliance dossier per vendor, comparison matrix, ranking, and category winners (mostCompliant, fewestTrackers, strongestHeaders, overallTrustLeader)",
    "inputSchema": {
      "type": "object",
      "properties": {
        "vendors": {
          "type": "array",
          "minItems": 2,
          "maxItems": 5,
          "items": {
            "type": "object",
            "properties": {
              "domain": {
                "type": "string"
              },
              "company": {
                "type": "string"
              }
            },
            "required": [
              "domain"
            ]
          },
          "default": [
            {
              "domain": "stripe.com",
              "company": "Stripe"
            },
            {
              "domain": "vercel.com",
              "company": "Vercel"
            }
          ]
        }
      }
    },
    "example": {
      "vendors": [
        {
          "domain": "stripe.com",
          "company": "Stripe"
        },
        {
          "domain": "vercel.com",
          "company": "Vercel"
        }
      ]
    }
  },
  {
    "service": "cloudpulse",
    "baseUrl": "https://cloudpulse-x402-api.vercel.app",
    "path": "/v1/net/bgp-rpki",
    "method": "POST",
    "priceUsd": 0.01,
    "description": "BGP routing & RPKI origin validation for an IP or domain (domain resolved via DNS-over-HTTPS): announced BGP prefix, origin ASN(s), AS holder name, registry block, RPKI ROA validity (valid/invalid/unknown), multi-origin (MOAS) flag and a BGP security score, via the free RIPEstat Data API",
    "inputSchema": {
      "type": "object",
      "properties": {
        "ip": {
          "type": "string",
          "default": "1.1.1.1",
          "description": "Public IPv4/IPv6 address (takes precedence over domain). Private/reserved IPs are rejected."
        },
        "domain": {
          "type": "string",
          "default": "cloudflare.com",
          "description": "Domain name to inspect (a URL is also accepted)"
        }
      }
    },
    "example": {
      "domain": "cloudflare.com",
      "ip": "1.1.1.1"
    }
  },
  {
    "service": "cloudpulse",
    "baseUrl": "https://cloudpulse-x402-api.vercel.app",
    "path": "/v1/net/tls-audit",
    "method": "POST",
    "priceUsd": 0.01,
    "description": "Live TLS inspection on port 443 (SSRF-safe): certificate subject, issuer, SAN count and sample, validFrom/validTo, days until expiry, serial, SHA-256 fingerprint, signature algorithm, key type/size, chain length, negotiated TLS protocol, cipher suite, ALPN, chain trust, self-signed/expired checks, issues and a 0-100 TLS health score with grade",
    "inputSchema": {
      "type": "object",
      "properties": {
        "domain": {
          "type": "string",
          "default": "cloudflare.com",
          "description": "Domain name to inspect (a URL is also accepted)"
        }
      }
    },
    "example": {
      "domain": "cloudflare.com"
    }
  },
  {
    "service": "cloudpulse",
    "baseUrl": "https://cloudpulse-x402-api.vercel.app",
    "path": "/v1/net/http-trace",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "HTTP redirect chain trace (up to 10 hops, SSRF-safe, every hop re-validated) for a URL or domain: per-hop status, Location, timing ms, final URL and status, HTTP-to-HTTPS upgrade check, server/CDN fingerprint (Cloudflare, Vercel, Fastly, AWS CloudFront, Akamai, Netlify, ...), HSTS, Alt-Svc / HTTP/3, compression, cache and security headers, 0-100 HTTP resilience score",
    "inputSchema": {
      "type": "object",
      "properties": {
        "url": {
          "type": "string",
          "default": "https://cloudflare.com",
          "description": "http(s) URL on port 80/443"
        },
        "domain": {
          "type": "string",
          "default": "cloudflare.com",
          "description": "Domain name to inspect (a URL is also accepted)"
        }
      }
    },
    "example": {
      "domain": "cloudflare.com",
      "url": "https://cloudflare.com"
    }
  },
  {
    "service": "cloudpulse",
    "baseUrl": "https://cloudpulse-x402-api.vercel.app",
    "path": "/v1/net/email-auth",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "Email authentication & transport security audit via DNS-over-HTTPS: MX records + provider detection (Google Workspace, Microsoft 365, Proton, Fastmail, ...), SPF record with recursive DNS-lookup count and all-mechanism policy, DMARC policy (none/quarantine/reject) with pct/rua/ruf/alignment, BIMI, MTA-STS (TXT + policy file mode/mx), TLS-RPT, 0-100 email security score and grade",
    "inputSchema": {
      "type": "object",
      "properties": {
        "domain": {
          "type": "string",
          "default": "cloudflare.com",
          "description": "Domain name to inspect (a URL is also accepted)"
        }
      }
    },
    "example": {
      "domain": "cloudflare.com"
    }
  },
  {
    "service": "cloudpulse",
    "baseUrl": "https://cloudpulse-x402-api.vercel.app",
    "path": "/v1/cloud/status",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "Live status aggregator across major cloud & developer providers (GitHub, Cloudflare, Vercel, OpenAI, Anthropic, Stripe; optionally Netlify, npm, Supabase) from their free public status JSON: overall indicator per provider, active incident count, active incidents, degraded components, scheduled maintenance and impacted providers; optional 'providers' filter",
    "inputSchema": {
      "type": "object",
      "properties": {
        "providers": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "github",
              "cloudflare",
              "vercel",
              "openai",
              "anthropic",
              "stripe",
              "netlify",
              "npm",
              "supabase",
              "all"
            ]
          },
          "description": "Optional subset of providers (default: github, cloudflare, vercel, openai, anthropic, stripe)"
        },
        "domain": {
          "type": "string",
          "default": "cloudflare.com",
          "description": "Domain name to inspect (a URL is also accepted)"
        }
      }
    },
    "example": {
      "domain": "cloudflare.com"
    }
  },
  {
    "service": "cloudpulse",
    "baseUrl": "https://cloudpulse-x402-api.vercel.app",
    "path": "/v1/infra/resilience-report",
    "method": "POST",
    "priceUsd": 0.5,
    "description": "Comprehensive single-domain infrastructure & security resilience dossier: BGP/RPKI, TLS certificate audit, HTTP/CDN trace, email authentication (SPF/DMARC/BIMI/MTA-STS/TLS-RPT) and DNS resilience (nameserver redundancy, DNSSEC, CAA, IPv6), combined into an overall resilience score (0-100), grade, risk tier and prioritized remediation recommendations",
    "inputSchema": {
      "type": "object",
      "properties": {
        "domain": {
          "type": "string",
          "default": "cloudflare.com",
          "description": "Domain name to inspect (a URL is also accepted)"
        }
      }
    },
    "example": {
      "domain": "cloudflare.com"
    }
  },
  {
    "service": "cloudpulse",
    "baseUrl": "https://cloudpulse-x402-api.vercel.app",
    "path": "/v1/infra/compare",
    "method": "POST",
    "priceUsd": 0.75,
    "description": "Side-by-side infrastructure & security resilience benchmark for 2-5 domains (default [\"cloudflare.com\",\"vercel.com\"]): full resilience profile per domain, comparison matrix, ranking, category winners (TLS, HTTP/CDN, Email Auth, BGP/RPKI, DNS, overall) and a ranked summary",
    "inputSchema": {
      "type": "object",
      "properties": {
        "domains": {
          "type": "array",
          "minItems": 2,
          "maxItems": 5,
          "items": {
            "type": "string"
          },
          "default": [
            "cloudflare.com",
            "vercel.com"
          ]
        }
      }
    },
    "example": {
      "domains": [
        "cloudflare.com",
        "vercel.com"
      ]
    }
  },
  {
    "service": "dataforge",
    "baseUrl": "https://dataforge-x402-api.vercel.app",
    "path": "/v1/data/csv-profile",
    "method": "POST",
    "priceUsd": 0.01,
    "description": "CSV profiler: parses rows/headers (quoted commas and newlines, auto-detected delimiters), infers column types (integer, number, boolean, date, email, url, uuid, string), and returns per-column null count/%, distinct count, top values, numeric min/max/mean/median/p95/std-dev/quartiles, IQR/z-score outliers, date ranges, duplicate rows, anomalies and JSON sample rows",
    "inputSchema": {
      "type": "object",
      "properties": {
        "csv": {
          "type": "string",
          "description": "CSV text (comma, semicolon, tab or pipe delimited; quoted fields supported). Omit to use the built-in sample sales dataset."
        },
        "records": {
          "type": "array",
          "items": {
            "type": "object"
          },
          "description": "Alternative: JSON array of row objects (max 10,000)"
        },
        "delimiter": {
          "type": "string",
          "description": "Optional explicit delimiter"
        }
      }
    },
    "example": {
      "csv": "order_id,customer_email,region,units,unit_price,revenue,ordered_at,returned\n1001,alice@example.com,EU,3,19.99,59.97,2026-01-04,false\n1002,bob@example.com,US,1,49.50,49.50,2026-01-05,false\n1003,carol@example.com,EU,5,19.99,99.95,2026-01-05,true\n1004,dave@example.com,APAC,2,120.00,240.00,2026-01-06,false\n1005,,US,4,19.99,79.96,2026-01-07,false\n1007,frank@example.com,US,250,19.99,4997.50,2026-01-09,false",
      "records": [
        {
          "customer_id": "C001",
          "email": "alice@example.com",
          "country": "RO",
          "monthly_spend": 49,
          "plan": "pro"
        },
        {
          "customer_id": "C002",
          "email": "bob@example.com",
          "country": "US",
          "monthly_spend": 19,
          "plan": "basic"
        },
        {
          "customer_id": "C003",
          "email": null,
          "country": "RO",
          "monthly_spend": 49,
          "plan": "pro"
        },
        {
          "customer_id": "C002",
          "email": "bob@example.com",
          "country": "US",
          "monthly_spend": 19,
          "plan": "basic"
        },
        {
          "customer_id": "C004",
          "email": "dave@example",
          "country": "KR",
          "monthly_spend": 1490,
          "plan": "enterprise"
        }
      ]
    }
  },
  {
    "service": "dataforge",
    "baseUrl": "https://dataforge-x402-api.vercel.app",
    "path": "/v1/data/json-schema-validate",
    "method": "POST",
    "priceUsd": 0.01,
    "description": "JSON Schema validator & inferrer: validates 'data' against a Draft-04/06/07/2019-09/2020-12 schema and returns structured errors (path, keyword, message, expected/actual), or infers a clean JSON Schema (types, formats, required fields, merged array-of-object shapes) from 'data' when 'schema' is omitted or inferSchema=true",
    "inputSchema": {
      "type": "object",
      "properties": {
        "data": {
          "description": "JSON value to validate or to infer a schema from"
        },
        "schema": {
          "type": "object",
          "description": "Optional JSON Schema; omit to infer"
        },
        "inferSchema": {
          "type": "boolean",
          "default": false
        },
        "formatAsError": {
          "type": "boolean",
          "default": false,
          "description": "Treat format mismatches as errors instead of warnings"
        }
      }
    },
    "example": {
      "data": {
        "id": "ord_1001",
        "customer": {
          "email": "alice@example.com",
          "name": "Alice"
        },
        "items": [
          {
            "sku": "SKU-1",
            "qty": 3,
            "price": 19.99
          }
        ],
        "total": 59.97,
        "currency": "USD",
        "paid": true
      },
      "schema": {
        "type": "object",
        "required": [
          "id",
          "total"
        ],
        "properties": {
          "id": {
            "type": "string",
            "pattern": "^ord_[0-9]+$"
          },
          "total": {
            "type": "number",
            "minimum": 0
          },
          "currency": {
            "type": "string",
            "minLength": 3,
            "maxLength": 3
          },
          "paid": {
            "type": "boolean"
          }
        }
      }
    }
  },
  {
    "service": "dataforge",
    "baseUrl": "https://dataforge-x402-api.vercel.app",
    "path": "/v1/data/jwt-x509-inspect",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "JWT & X.509 inspector: decodes JWT header/payload, computes expiry status (expired, expiresInSeconds, issuedAt, lifetime) and runs security checks (alg none, HMAC/algorithm-confusion, missing exp/aud/iss, jku/x5u, suspicious kid, long lifetime); or parses a PEM X.509 certificate (subject, issuer, validity, daysUntilExpiry, SHA-256 fingerprint, SANs, key usage, key type/size, chain links). Stateless: tokens are never logged or stored",
    "inputSchema": {
      "type": "object",
      "properties": {
        "jwt": {
          "type": "string",
          "description": "JWT/JWS string (Bearer prefix allowed)"
        },
        "certificate": {
          "type": "string",
          "description": "PEM X.509 certificate (chain allowed)"
        }
      }
    },
    "example": {
      "jwt": "eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImRhdGFmb3JnZS1zYW1wbGUtMjAyNiJ9.eyJpc3MiOiJodHRwczovL2F1dGguZGF0YWZvcmdlLmV4YW1wbGUiLCJzdWIiOiJhZ2VudC1kZW1vLTAwMSIsImF1ZCI6Imh0dHBzOi8vYXBpLmRhdGFmb3JnZS5leGFtcGxlIiwiaWF0IjoxNzk3NTgwODA0LCJleHAiOjE3OTc1ODQ0MDQsInNjb3BlIjoiZGF0YTpyZWFkIGRhdGE6d3JpdGUiLCJyb2xlIjoiYW5hbHlzdCJ9.bQNd9lZjqAXcvsBIbjiIlRaMobOAQRG6d8-SuWjnv1HgoXiUlCt7DWR6Rb8vDCkMLmUt9NLodmM5J8Ety8XX5Q"
    }
  },
  {
    "service": "dataforge",
    "baseUrl": "https://dataforge-x402-api.vercel.app",
    "path": "/v1/data/cron-regex-explain",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "Cron & regex explainer: human-readable explanation of a 5-field cron expression (lists, ranges, steps, names, aliases) with the next N run times in UTC (N up to 20), and/or a token-by-token regex explanation with match results, numbered/named capture groups and a static ReDoS risk check (nested quantifiers, overlapping alternations); regex execution is sandboxed with a hard timeout",
    "inputSchema": {
      "type": "object",
      "properties": {
        "cron": {
          "type": "string",
          "description": "5-field cron expression, e.g. '*/15 9-17 * * 1-5'"
        },
        "count": {
          "type": "integer",
          "minimum": 1,
          "maximum": 20,
          "default": 10
        },
        "regex": {
          "type": "string",
          "description": "JavaScript regular expression pattern"
        },
        "flags": {
          "type": "string",
          "description": "Regex flags (d g i m s u v y)"
        },
        "text": {
          "type": "string",
          "description": "Text to test the regex against"
        }
      }
    },
    "example": {
      "cron": "*/15 9-17 * * 1-5",
      "regex": "^(?<user>[\\w.+-]+)@(?<domain>[\\w-]+(?:\\.[\\w-]+)+)$"
    }
  },
  {
    "service": "dataforge",
    "baseUrl": "https://dataforge-x402-api.vercel.app",
    "path": "/v1/data/markdown-audit",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "Markdown audit: sanitized HTML (raw HTML escaped, javascript: URLs neutralized), table of contents with heading slugs and levels, extracted links, images and code blocks, word/sentence/syllable counts, estimated reading time, Flesch Reading Ease and Flesch-Kincaid grade, plus heading-hierarchy and SEO structure warnings with a 0-100 structure score",
    "inputSchema": {
      "type": "object",
      "properties": {
        "markdown": {
          "type": "string",
          "description": "Markdown text (omit to use the built-in sample document)"
        }
      }
    },
    "example": {
      "markdown": "# Getting Started with x402\n\nx402 lets **AI agents** pay for API calls with *USDC on Base*.\n\n## How payment works\n\n1. Send a request.\n2. Receive HTTP 402.\n3. Retry with payment.\n\nRead the [x402 documentation](https://docs.x402.org)."
    }
  },
  {
    "service": "dataforge",
    "baseUrl": "https://dataforge-x402-api.vercel.app",
    "path": "/v1/data/dataset-quality-report",
    "method": "POST",
    "priceUsd": 0.5,
    "description": "Dataset quality audit for CSV or JSON records (up to 10,000 rows): inferred JSON Schema, per-column profile, completeness matrix, exact and near-duplicate row detection, numeric outlier scan (IQR and z-score), consistency checks (mixed types, casing, date formats, invalid emails), PII pattern detection (emails, phones, SSN, IBAN, payment cards, IPs — masked in the report), overall 0-100 quality score with grade and prioritized cleaning recommendations",
    "inputSchema": {
      "type": "object",
      "properties": {
        "csv": {
          "type": "string",
          "description": "CSV text (comma, semicolon, tab or pipe delimited; quoted fields supported). Omit to use the built-in sample sales dataset."
        },
        "records": {
          "type": "array",
          "items": {
            "type": "object"
          },
          "description": "JSON array of row objects (max 10,000 rows)"
        }
      }
    },
    "example": {
      "csv": "order_id,customer_email,region,units,unit_price,revenue,ordered_at,returned\n1001,alice@example.com,EU,3,19.99,59.97,2026-01-04,false\n1002,bob@example.com,US,1,49.50,49.50,2026-01-05,false\n1003,carol@example.com,EU,5,19.99,99.95,2026-01-05,true\n1004,dave@example.com,APAC,2,120.00,240.00,2026-01-06,false\n1005,,US,4,19.99,79.96,2026-01-07,false\n1007,frank@example.com,US,250,19.99,4997.50,2026-01-09,false",
      "records": [
        {
          "customer_id": "C001",
          "email": "alice@example.com",
          "country": "RO",
          "monthly_spend": 49,
          "plan": "pro"
        },
        {
          "customer_id": "C002",
          "email": "bob@example.com",
          "country": "US",
          "monthly_spend": 19,
          "plan": "basic"
        },
        {
          "customer_id": "C003",
          "email": null,
          "country": "RO",
          "monthly_spend": 49,
          "plan": "pro"
        },
        {
          "customer_id": "C002",
          "email": "bob@example.com",
          "country": "US",
          "monthly_spend": 19,
          "plan": "basic"
        },
        {
          "customer_id": "C004",
          "email": "dave@example",
          "country": "KR",
          "monthly_spend": 1490,
          "plan": "enterprise"
        }
      ]
    }
  },
  {
    "service": "dataforge",
    "baseUrl": "https://dataforge-x402-api.vercel.app",
    "path": "/v1/data/schema-diff",
    "method": "POST",
    "priceUsd": 0.75,
    "description": "Schema & data diff: compares 'before' and 'after' (two JSON objects/arrays, two CSV strings/record arrays, or two JSON Schemas) with added/removed/renamed-candidate fields, type changes, constraint and enum changes, breaking vs non-breaking classification, per-column null and numeric distribution drift, row-level added/removed/changed summary (keyed by id column when available) and a prioritized migration checklist",
    "inputSchema": {
      "type": "object",
      "properties": {
        "before": {
          "description": "Previous JSON object/array, CSV string, record array or JSON Schema"
        },
        "after": {
          "description": "New JSON object/array, CSV string, record array or JSON Schema"
        }
      }
    },
    "example": {
      "before": {
        "id": "ord_1001",
        "region": "EU",
        "total": 59.97,
        "currency": "USD",
        "notes": "gift"
      },
      "after": {
        "id": "ord_1001",
        "market": "EU",
        "total": "59.97",
        "currency": "USD",
        "channel": "web"
      }
    }
  },
  {
    "service": "dataforge",
    "baseUrl": "https://dataforge-x402-api.vercel.app",
    "path": "/v1/data/pii-compliance-audit",
    "method": "POST",
    "priceUsd": 1,
    "description": "Deep PII, secret & regulatory compliance audit (GDPR, CCPA, HIPAA Safe Harbor, PCI-DSS, SOC2) for CSV/JSON datasets up to 10,000 rows: detects 16 PII/credential classes, evaluates quasi-identifier k-anonymity risk, scores compliance readiness 0-100, and returns remediation policies, redaction spec and sanitized dataset preview",
    "inputSchema": {
      "type": "object",
      "properties": {
        "csv": { "type": "string", "description": "CSV text (omit to use built-in sample)" },
        "records": { "type": "array", "items": { "type": "object" }, "description": "JSON array of row objects (max 10,000)" },
        "mode": { "type": "string", "enum": ["mask", "hash", "drop_pii_columns"], "default": "mask" },
        "salt": { "type": "string", "description": "Optional salt for deterministic SHA-256 pseudonymization" },
        "previewRows": { "type": "integer", "minimum": 1, "maximum": 100, "default": 10 }
      }
    },
    "example": { "mode": "mask", "previewRows": 5 }
  },
  {
    "service": "dataforge",
    "baseUrl": "https://dataforge-x402-api.vercel.app",
    "path": "/v1/data/dataset-reconcile",
    "method": "POST",
    "priceUsd": 1.25,
    "description": "Multi-table dataset & financial ledger reconciliation for two CSV/JSON datasets (up to 10,000 rows each): auto-detects join keys, classifies exact matches, value discrepancies with numeric deltas & % variance, orphans, duplicate keys, fuzzy entity-resolution candidates, column numeric totals and prioritized exception queue",
    "inputSchema": {
      "type": "object",
      "properties": {
        "source": { "description": "Source CSV string or array of row objects" },
        "target": { "description": "Target CSV string or array of row objects" },
        "keyColumns": { "type": "array", "items": { "type": "string" } },
        "amountColumns": { "type": "array", "items": { "type": "string" } },
        "numericTolerance": { "type": "number", "default": 0.001 },
        "fuzzyThreshold": { "type": "number", "minimum": 0.4, "maximum": 0.99, "default": 0.72 }
      }
    },
    "example": { "numericTolerance": 0.01 }
  },
  {
    "service": "dataforge",
    "baseUrl": "https://dataforge-x402-api.vercel.app",
    "path": "/v1/data/ml-readiness-dossier",
    "method": "POST",
    "priceUsd": 1.5,
    "description": "Comprehensive ML & analytics readiness dossier for CSV/JSON datasets (up to 10,000 rows): target & task inference, class imbalance, target-leakage & collinearity hazards, Pearson/Spearman correlation matrix, skewness/kurtosis, co-missingness, per-feature engineering recipes, 0-100 ML Readiness Score, PostgreSQL DDL and scikit-learn ColumnTransformer pipeline code",
    "inputSchema": {
      "type": "object",
      "properties": {
        "csv": { "type": "string", "description": "CSV text (omit to use built-in sample)" },
        "records": { "type": "array", "items": { "type": "object" }, "description": "JSON array of row objects (max 10,000)" },
        "targetColumn": { "type": "string", "description": "Optional target column (auto-inferred if omitted)" },
        "tableName": { "type": "string", "default": "dataset_table" }
      }
    },
    "example": { "tableName": "customer_churn" }
  },
  {
    "service": "hirepulse",
    "baseUrl": "https://hirepulse-x402-api.vercel.app",
    "path": "/v1/ats/detect",
    "method": "POST",
    "priceUsd": 0.01,
    "description": "Detect which ATS (Greenhouse, Lever, or Ashby) a company uses, total open roles, and public board URL",
    "inputSchema": {
      "type": "object",
      "required": [
        "company_slug"
      ],
      "properties": {
        "company_slug": {
          "type": "string",
          "default": "stripe",
          "description": "Company board slug, e.g. stripe, discord, figma, linear, notion, ramp, palantir"
        }
      }
    },
    "example": {
      "company_slug": "stripe"
    }
  },
  {
    "service": "hirepulse",
    "baseUrl": "https://hirepulse-x402-api.vercel.app",
    "path": "/v1/jobs/company",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "Fetch and normalize open jobs for a company from Greenhouse, Lever, or Ashby with keyword, remote, and limit filters",
    "inputSchema": {
      "type": "object",
      "required": [
        "company_slug"
      ],
      "properties": {
        "company_slug": {
          "type": "string",
          "default": "stripe",
          "description": "Company board slug"
        },
        "ats": {
          "type": "string",
          "enum": [
            "auto",
            "greenhouse",
            "lever",
            "ashby"
          ],
          "default": "auto",
          "description": "ATS provider or auto-detect"
        },
        "keyword": {
          "type": "string",
          "default": "",
          "description": "Optional keyword filter across title, department, and location"
        },
        "remote_only": {
          "type": "boolean",
          "default": false,
          "description": "Return only remote-eligible roles"
        },
        "limit": {
          "type": "integer",
          "default": 25,
          "minimum": 1,
          "maximum": 200,
          "description": "Max normalized job listings to return"
        }
      }
    },
    "example": {
      "company_slug": "stripe",
      "ats": "auto",
      "keyword": "",
      "remote_only": false,
      "limit": 25
    }
  },
  {
    "service": "hirepulse",
    "baseUrl": "https://hirepulse-x402-api.vercel.app",
    "path": "/v1/jobs/search-multi",
    "method": "POST",
    "priceUsd": 0.04,
    "description": "Scan multiple companies across Greenhouse, Lever, and Ashby in parallel and return unified normalized job listings",
    "inputSchema": {
      "type": "object",
      "required": [
        "companies"
      ],
      "properties": {
        "companies": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "default": [
            "stripe",
            "figma",
            "linear"
          ],
          "description": "Up to 10 company board slugs"
        },
        "keyword": {
          "type": "string",
          "default": "engineer",
          "description": "Optional keyword filter"
        },
        "remote_only": {
          "type": "boolean",
          "default": false,
          "description": "Filter to remote roles only"
        },
        "limit_per_company": {
          "type": "integer",
          "default": 20,
          "minimum": 1,
          "maximum": 100,
          "description": "Max jobs returned per company"
        }
      }
    },
    "example": {
      "companies": [
        "stripe",
        "figma",
        "linear"
      ],
      "keyword": "engineer",
      "remote_only": false
    }
  },
  {
    "service": "hirepulse",
    "baseUrl": "https://hirepulse-x402-api.vercel.app",
    "path": "/v1/hiring/signals",
    "method": "POST",
    "priceUsd": 0.03,
    "description": "Compute B2B hiring signals for a company: total open roles, department breakdown (engineering, AI/ML, sales, marketing, ops), remote %, seniority mix, and hiring velocity",
    "inputSchema": {
      "type": "object",
      "required": [
        "company_slug"
      ],
      "properties": {
        "company_slug": {
          "type": "string",
          "default": "stripe",
          "description": "Company board slug"
        },
        "ats": {
          "type": "string",
          "enum": [
            "auto",
            "greenhouse",
            "lever",
            "ashby"
          ],
          "default": "auto",
          "description": "ATS provider or auto-detect"
        }
      }
    },
    "example": {
      "company_slug": "stripe",
      "ats": "auto"
    }
  },
  {
    "service": "hirepulse",
    "baseUrl": "https://hirepulse-x402-api.vercel.app",
    "path": "/v1/jobs/departments",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "Return structured department and location headcount distribution for a company's open roles",
    "inputSchema": {
      "type": "object",
      "required": [
        "company_slug"
      ],
      "properties": {
        "company_slug": {
          "type": "string",
          "default": "linear",
          "description": "Company board slug"
        },
        "ats": {
          "type": "string",
          "enum": [
            "auto",
            "greenhouse",
            "lever",
            "ashby"
          ],
          "default": "auto",
          "description": "ATS provider or auto-detect"
        }
      }
    },
    "example": {
      "company_slug": "linear",
      "ats": "auto"
    }
  },
  {
    "service": "hirepulse",
    "baseUrl": "https://hirepulse-x402-api.vercel.app",
    "path": "/v1/jobs/compare",
    "method": "POST",
    "priceUsd": 0.05,
    "description": "Compare open-role hiring signals, department focus, remote %, and AI/ML investment across 2-5 competitor companies side by side",
    "inputSchema": {
      "type": "object",
      "required": [
        "companies"
      ],
      "properties": {
        "companies": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "minItems": 2,
          "maxItems": 5,
          "default": [
            "stripe",
            "linear",
            "ramp"
          ],
          "description": "2 to 5 company board slugs to compare"
        }
      }
    },
    "example": {
      "companies": [
        "stripe",
        "linear",
        "ramp"
      ]
    }
  },
  {
    "service": "transcriptpulse",
    "baseUrl": "https://transcriptpulse-x402-api.vercel.app",
    "path": "/v1/video/metadata",
    "method": "POST",
    "priceUsd": 0.01,
    "description": "Extract YouTube video metadata: title, author, channel URL, thumbnail, duration, view count, publish date, description, tags, and available caption languages",
    "inputSchema": {
      "type": "object",
      "required": [
        "url"
      ],
      "properties": {
        "url": {
          "type": "string",
          "default": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
          "description": "YouTube video URL (watch, shorts, youtu.be, embed) or 11-character video ID"
        }
      }
    },
    "example": {
      "url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
    }
  },
  {
    "service": "transcriptpulse",
    "baseUrl": "https://transcriptpulse-x402-api.vercel.app",
    "path": "/v1/video/transcript",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "Extract timed transcript segments, full clean text, word count, and caption language for any public YouTube video or Short",
    "inputSchema": {
      "type": "object",
      "required": [
        "url"
      ],
      "properties": {
        "url": {
          "type": "string",
          "default": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
          "description": "YouTube video URL or 11-character video ID"
        },
        "lang": {
          "type": "string",
          "default": "en",
          "description": "Preferred ISO 639-1 caption language code (e.g. en, es, de, fr)"
        },
        "include_segments": {
          "type": "boolean",
          "default": true,
          "description": "Include individual timestamped segments in addition to full_text"
        }
      }
    },
    "example": {
      "url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      "lang": "en",
      "include_segments": true
    }
  },
  {
    "service": "transcriptpulse",
    "baseUrl": "https://transcriptpulse-x402-api.vercel.app",
    "path": "/v1/video/analyze",
    "method": "POST",
    "priceUsd": 0.03,
    "description": "Analyze a YouTube video's transcript and metadata: opening 30s hook text & signals, top keywords, reading time, speaking pace (WPM), key sentences, and chapters",
    "inputSchema": {
      "type": "object",
      "required": [
        "url"
      ],
      "properties": {
        "url": {
          "type": "string",
          "default": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
          "description": "YouTube video URL or 11-character video ID"
        },
        "lang": {
          "type": "string",
          "default": "en",
          "description": "Preferred caption language code"
        },
        "hook_seconds": {
          "type": "integer",
          "default": 30,
          "minimum": 5,
          "maximum": 90,
          "description": "Opening hook window in seconds (default 30)"
        }
      }
    },
    "example": {
      "url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      "lang": "en",
      "hook_seconds": 30
    }
  },
  {
    "service": "transcriptpulse",
    "baseUrl": "https://transcriptpulse-x402-api.vercel.app",
    "path": "/v1/video/batch-metadata",
    "method": "POST",
    "priceUsd": 0.04,
    "description": "Extract structured metadata in parallel for up to 10 YouTube video URLs or IDs in a single API call",
    "inputSchema": {
      "type": "object",
      "required": [
        "urls"
      ],
      "properties": {
        "urls": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "minItems": 1,
          "maxItems": 10,
          "default": [
            "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          ],
          "description": "Up to 10 YouTube video URLs or 11-character video IDs"
        }
      }
    },
    "example": {
      "urls": [
        "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
      ]
    }
  },
  {
    "service": "transcriptpulse",
    "baseUrl": "https://transcriptpulse-x402-api.vercel.app",
    "path": "/v1/channel/recent",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "Fetch a YouTube channel's recent videos (title, URL, video ID, publish date, thumbnail, summary) from a channel ID, @handle, or channel URL",
    "inputSchema": {
      "type": "object",
      "required": [
        "channel"
      ],
      "properties": {
        "channel": {
          "type": "string",
          "default": "@GoogleDevelopers",
          "description": "YouTube channel ID (UC...), @handle, or channel URL"
        },
        "limit": {
          "type": "integer",
          "default": 10,
          "minimum": 1,
          "maximum": 25,
          "description": "Max recent videos to return (1-25)"
        }
      }
    },
    "example": {
      "channel": "@GoogleDevelopers",
      "limit": 10
    }
  },
  {
    "service": "transcriptpulse",
    "baseUrl": "https://transcriptpulse-x402-api.vercel.app",
    "path": "/v1/video/search-transcript",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "Search a YouTube video's transcript for keywords or phrases and return matching timestamped clips with direct ?t=XXs jump URLs",
    "inputSchema": {
      "type": "object",
      "required": [
        "url",
        "query"
      ],
      "properties": {
        "url": {
          "type": "string",
          "default": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
          "description": "YouTube video URL or 11-character video ID"
        },
        "query": {
          "type": "string",
          "default": "never gonna",
          "description": "Keyword or phrase to search inside the video transcript"
        },
        "lang": {
          "type": "string",
          "default": "en",
          "description": "Preferred caption language code"
        },
        "limit": {
          "type": "integer",
          "default": 10,
          "minimum": 1,
          "maximum": 50,
          "description": "Maximum number of timestamped matches to return"
        }
      }
    },
    "example": {
      "url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      "query": "never gonna",
      "lang": "en",
      "limit": 10
    }
  },
  {
    "service": "leadpulse",
    "baseUrl": "https://leadpulse-x402-api.vercel.app",
    "path": "/v1/company/enrich",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "Enrich a company domain: name, tagline, description, social profiles, public emails, key pages, favicon/OG image and tech stack summary",
    "inputSchema": {
      "type": "object",
      "required": [
        "domain"
      ],
      "properties": {
        "domain": {
          "type": "string",
          "default": "linear.app",
          "description": "Company domain or URL, e.g. stripe.com"
        }
      }
    },
    "example": {
      "domain": "linear.app"
    }
  },
  {
    "service": "leadpulse",
    "baseUrl": "https://leadpulse-x402-api.vercel.app",
    "path": "/v1/company/tech-stack",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "Detect 50+ technologies (CDN/hosting, frameworks, CMS, analytics, marketing, payments) from live HTTP headers and HTML signatures",
    "inputSchema": {
      "type": "object",
      "required": [
        "domain"
      ],
      "properties": {
        "domain": {
          "type": "string",
          "default": "vercel.com",
          "description": "Company domain or URL, e.g. stripe.com"
        }
      }
    },
    "example": {
      "domain": "vercel.com"
    }
  },
  {
    "service": "leadpulse",
    "baseUrl": "https://leadpulse-x402-api.vercel.app",
    "path": "/v1/company/contacts",
    "method": "POST",
    "priceUsd": 0.02,
    "description": "Extract public contact emails, mailto links, social URLs and contact page URLs from the homepage, /contact and /about (max 3 pages)",
    "inputSchema": {
      "type": "object",
      "required": [
        "domain"
      ],
      "properties": {
        "domain": {
          "type": "string",
          "default": "stripe.com",
          "description": "Company domain or URL, e.g. stripe.com"
        }
      }
    },
    "example": {
      "domain": "stripe.com"
    }
  },
  {
    "service": "leadpulse",
    "baseUrl": "https://leadpulse-x402-api.vercel.app",
    "path": "/v1/company/pricing-summary",
    "method": "POST",
    "priceUsd": 0.03,
    "description": "Find a company's pricing page and extract price points, plan tiers, free tier, trial, enterprise, per-seat and billing-period signals",
    "inputSchema": {
      "type": "object",
      "required": [
        "domain"
      ],
      "properties": {
        "domain": {
          "type": "string",
          "default": "linear.app",
          "description": "Company domain or URL, e.g. stripe.com"
        }
      }
    },
    "example": {
      "domain": "linear.app"
    }
  },
  {
    "service": "leadpulse",
    "baseUrl": "https://leadpulse-x402-api.vercel.app",
    "path": "/v1/company/batch-enrich",
    "method": "POST",
    "priceUsd": 0.05,
    "description": "Enrich up to 5 company domains concurrently in one call",
    "inputSchema": {
      "type": "object",
      "required": [
        "domains"
      ],
      "properties": {
        "domains": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "minItems": 1,
          "maxItems": 5,
          "default": [
            "stripe.com",
            "linear.app",
            "vercel.com"
          ],
          "description": "1-5 company domains"
        }
      }
    },
    "example": {
      "domains": [
        "stripe.com",
        "linear.app",
        "vercel.com"
      ]
    }
  },
  {
    "service": "leadpulse",
    "baseUrl": "https://leadpulse-x402-api.vercel.app",
    "path": "/v1/company/compare",
    "method": "POST",
    "priceUsd": 0.04,
    "description": "Compare 2-4 competitor domains side by side on tech stack, social channels, pricing signals and key pages",
    "inputSchema": {
      "type": "object",
      "required": [
        "domains"
      ],
      "properties": {
        "domains": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "minItems": 2,
          "maxItems": 4,
          "default": [
            "linear.app",
            "vercel.com"
          ],
          "description": "2-4 company domains"
        }
      }
    },
    "example": {
      "domains": [
        "linear.app",
        "vercel.com"
      ]
    }
  },
    {
      "service": "shoppulse",
      "baseUrl": "https://shoppulse-x402-api.vercel.app",
      "path": "/v1/store/detect",
      "method": "POST",
      "priceUsd": 0.01,
      "description": "Detect e-commerce platform (Shopify, WooCommerce, BigCommerce, Magento, Squarespace, Webflow, Custom), currency signals, sitemap URLs, and store title/description",
      "inputSchema": {
        "type": "object",
        "required": [
          "domain"
        ],
        "properties": {
          "domain": {
            "type": "string",
            "default": "allbirds.com",
            "description": "Store domain or URL, e.g. allbirds.com"
          }
        }
      },
      "example": {
        "domain": "allbirds.com"
      }
    },
    {
      "service": "shoppulse",
      "baseUrl": "https://shoppulse-x402-api.vercel.app",
      "path": "/v1/shopify/products",
      "method": "POST",
      "priceUsd": 0.02,
      "description": "Fetch live public /products.json catalog from any Shopify store with prices, compare-at discounts, variants, availability, tags, vendors, and pagination",
      "inputSchema": {
        "type": "object",
        "required": [
          "domain"
        ],
        "properties": {
          "domain": {
            "type": "string",
            "default": "allbirds.com",
            "description": "Shopify store domain or URL"
          },
          "limit": {
            "type": "integer",
            "minimum": 1,
            "maximum": 250,
            "default": 25,
            "description": "Products per page (1-250)"
          },
          "page": {
            "type": "integer",
            "minimum": 1,
            "maximum": 50,
            "default": 1,
            "description": "Page number (1-50)"
          },
          "collection": {
            "type": "string",
            "description": "Optional collection handle to scope products to /collections/<handle>/products.json"
          }
        }
      },
      "example": {
        "domain": "allbirds.com",
        "limit": 25,
        "page": 1
      }
    },
    {
      "service": "shoppulse",
      "baseUrl": "https://shoppulse-x402-api.vercel.app",
      "path": "/v1/product/extract",
      "method": "POST",
      "priceUsd": 0.02,
      "description": "Extract structured product metadata (JSON-LD Product/Offer, OpenGraph, Twitter, price, currency, availability, brand, SKU, rating, images) from any product URL",
      "inputSchema": {
        "type": "object",
        "required": [
          "url"
        ],
        "properties": {
          "url": {
            "type": "string",
            "default": "https://www.allbirds.com/products/womens-featherbed-insole-dasher-nz",
            "description": "Full public product page URL"
          }
        }
      },
      "example": {
        "url": "https://www.allbirds.com/products/womens-featherbed-insole-dasher-nz"
      }
    },
    {
      "service": "shoppulse",
      "baseUrl": "https://shoppulse-x402-api.vercel.app",
      "path": "/v1/store/collections",
      "method": "POST",
      "priceUsd": 0.02,
      "description": "Fetch public /collections.json category list from a Shopify store including title, handle, products_count, description, and updated_at",
      "inputSchema": {
        "type": "object",
        "required": [
          "domain"
        ],
        "properties": {
          "domain": {
            "type": "string",
            "default": "allbirds.com",
            "description": "Shopify store domain or URL"
          },
          "limit": {
            "type": "integer",
            "minimum": 1,
            "maximum": 250,
            "default": 50,
            "description": "Collections per page (1-250)"
          },
          "page": {
            "type": "integer",
            "minimum": 1,
            "maximum": 50,
            "default": 1,
            "description": "Page number (1-50)"
          }
        }
      },
      "example": {
        "domain": "allbirds.com",
        "limit": 50,
        "page": 1
      }
    },
    {
      "service": "shoppulse",
      "baseUrl": "https://shoppulse-x402-api.vercel.app",
      "path": "/v1/store/price-stats",
      "method": "POST",
      "priceUsd": 0.03,
      "description": "Analyze a Shopify store catalog to compute total products/variants, min/max/average/median price, discount rate, out-of-stock rate, top vendors, and top tags",
      "inputSchema": {
        "type": "object",
        "required": [
          "domain"
        ],
        "properties": {
          "domain": {
            "type": "string",
            "default": "allbirds.com",
            "description": "Shopify store domain or URL"
          },
          "limit": {
            "type": "integer",
            "minimum": 1,
            "maximum": 250,
            "default": 100,
            "description": "Number of products to sample (1-250)"
          }
        }
      },
      "example": {
        "domain": "allbirds.com",
        "limit": 100
      }
    },
    {
      "service": "shoppulse",
      "baseUrl": "https://shoppulse-x402-api.vercel.app",
      "path": "/v1/store/compare",
      "method": "POST",
      "priceUsd": 0.04,
      "description": "Compare 2-3 Shopify stores side-by-side on product count, price range, average/median price, discount rate, out-of-stock rate, and top categories",
      "inputSchema": {
        "type": "object",
        "required": [
          "domains"
        ],
        "properties": {
          "domains": {
            "type": "array",
            "items": {
              "type": "string"
            },
            "minItems": 2,
            "maxItems": 3,
            "default": [
              "allbirds.com",
              "kith.com"
            ],
            "description": "2-3 Shopify store domains to compare"
          },
          "limit": {
            "type": "integer",
            "minimum": 1,
            "maximum": 250,
            "default": 50,
            "description": "Products to sample per store (1-250)"
          }
        }
      },
      "example": {
        "domains": [
          "allbirds.com",
          "kith.com"
        ],
        "limit": 50
      }
    },
    {
      "service": "searchpulse",
      "baseUrl": "https://searchpulse-x402-api.vercel.app",
      "path": "/v1/seo/audit",
      "method": "POST",
      "priceUsd": 0.02,
      "description": "Full on-page SEO audit: title/meta length, canonical, viewport/lang/robots, H1-H3 hierarchy, word count, image alt coverage, OpenGraph/Twitter, JSON-LD types, 0-100 score and prioritized fixes",
      "inputSchema": {
        "type": "object",
        "properties": {
          "url": {
            "type": "string",
            "default": "vercel.com",
            "description": "Page URL or domain, e.g. vercel.com"
          }
        }
      },
      "example": {
        "url": "vercel.com"
      }
    },
    {
      "service": "searchpulse",
      "baseUrl": "https://searchpulse-x402-api.vercel.app",
      "path": "/v1/geo/readiness",
      "method": "POST",
      "priceUsd": 0.02,
      "description": "AI-search (GEO) readiness: robots.txt allow/block for GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Google-Extended, llms.txt presence & links, JSON-LD, 0-100 score, A-F grade and recommendations",
      "inputSchema": {
        "type": "object",
        "properties": {
          "url": {
            "type": "string",
            "default": "rolenod-devtools.vercel.app",
            "description": "Page URL or domain, e.g. vercel.com"
          }
        }
      },
      "example": {
        "url": "rolenod-devtools.vercel.app"
      }
    },
    {
      "service": "searchpulse",
      "baseUrl": "https://searchpulse-x402-api.vercel.app",
      "path": "/v1/seo/sitemap",
      "method": "POST",
      "priceUsd": 0.02,
      "description": "Discover and parse sitemap.xml (via robots.txt or /sitemap.xml, sitemap index up to 5 children): URL count, sample URLs, lastmod freshness, top path segments",
      "inputSchema": {
        "type": "object",
        "properties": {
          "url": {
            "type": "string",
            "default": "vercel.com",
            "description": "Page URL or domain, e.g. vercel.com"
          }
        }
      },
      "example": {
        "url": "vercel.com"
      }
    },
    {
      "service": "searchpulse",
      "baseUrl": "https://searchpulse-x402-api.vercel.app",
      "path": "/v1/seo/links",
      "method": "POST",
      "priceUsd": 0.02,
      "description": "Extract page links: internal vs external, nofollow/sponsored/ugc ratios, anchor text summary, and HTTP status check of up to 10 sampled links to find broken links",
      "inputSchema": {
        "type": "object",
        "properties": {
          "url": {
            "type": "string",
            "default": "vercel.com",
            "description": "Page URL or domain, e.g. vercel.com"
          },
          "checkStatus": {
            "type": "boolean",
            "default": true,
            "description": "Check HTTP status of up to 10 sampled links"
          },
          "maxCheck": {
            "type": "integer",
            "minimum": 1,
            "maximum": 10,
            "default": 10
          }
        }
      },
      "example": {
        "url": "vercel.com",
        "checkStatus": true
      }
    },
    {
      "service": "searchpulse",
      "baseUrl": "https://searchpulse-x402-api.vercel.app",
      "path": "/v1/seo/compare",
      "method": "POST",
      "priceUsd": 0.04,
      "description": "Side-by-side SEO & GEO benchmark of 2-4 competitor URLs: scores, title/meta quality, schema types, AI-crawler access, llms.txt and winner per metric",
      "inputSchema": {
        "type": "object",
        "properties": {
          "urls": {
            "type": "array",
            "items": {
              "type": "string"
            },
            "minItems": 2,
            "maxItems": 4,
            "default": [
              "vercel.com",
              "linear.app"
            ],
            "description": "2-4 URLs or domains"
          }
        }
      },
      "example": {
        "urls": [
          "vercel.com",
          "linear.app"
        ]
      }
    }
];

/** MCP tool name for an endpoint, e.g. agentintel_web_markdown. */
export function toolName(e: EndpointDef): string {
  return e.service + "_" + e.path.replace(/^\/v1\//, "").replace(/[\/-]/g, "_");
}

export function findEndpoint(service: string, path: string): EndpointDef | undefined {
  const p = path.startsWith("/") ? path : "/" + path;
  return ENDPOINTS.find((e) => e.service === service && e.path === p);
}
