#!/usr/bin/env bash
# Unpaid probes: each returns HTTP 402 with payment requirements in the PAYMENT-REQUIRED header.
curl -i -X POST https://agentintel-x402-api.vercel.app/v1/web/markdown \
  -H 'content-type: application/json' -d '{"url":"https://example.com"}'

curl -i -X POST https://chainpulse-x402-api.vercel.app/v1/defi/yields \
  -H 'content-type: application/json' -d '{"chain":"base","symbol":"USDC"}'

# Discovery documents
curl -s https://agentintel-x402-api.vercel.app/openapi.json
curl -s https://chainpulse-x402-api.vercel.app/.well-known/x402
