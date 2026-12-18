// Generated from the live /.well-known/x402 and /openapi.json of each service (2026-12-18).
export type ServiceId = "agentintel" | "chainpulse" | "devintel";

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
    x402scan: "",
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
