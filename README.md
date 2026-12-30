# n8n-nodes-mena-commerce-intel

Official-standard **zero-dependency, declarative n8n community node** (`usableAsTool: true`) connecting n8n workflows and AI Agents to **Elgeheni Studio's live MENA Intelligence Server Actors**:

1. **Store Product & BNPL (`salla-zid-store-scraper`):** Check live prices, discounts, variants, BNPL gateways (`Tabby`, `Tamara`, `Mada`, `Apple Pay`, `Paymob`, `Fawry`), and marketing pixels across Salla, Zid, and Shopify storefronts.
2. **Saudi Real Estate (`saudi-moj-real-estate-transactions`):** Get median/P25/P75 SAR/sqm valuations across **152+ Saudi districts (AR/EN)** with White Land Tax zones, Vision 2030 corridors, and asking-vs-sold comparisons.
3. **GCC Merchant KYB (`gcc-merchant-kyb-verifier`):** Verify Saudi Business Center (SBC) certificates, CR/700, ZATCA VAT, UAE TRN, BNPL, TLS SSL, and DNS MX with deterministic `0–100` trust scores.

## Verified Node Compliance
- **Zero runtime `dependencies`** (100% declarative n8n routing).
- **`n8nNodesApiVersion: 1`**, `strict: true`, `usableAsTool: true`.
- Published via GitHub Actions with **`npm publish --provenance`**.

## Setup
Add your **Apify API Token** in the `MENA Commerce Intel (Apify Token) API` credential inside n8n.

## License
MIT © Yusif Hany (Elgeheni Studio)
