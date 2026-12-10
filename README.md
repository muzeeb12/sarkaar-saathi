# Sarkaar Saathi — Multilingual Citizen Services Guidance Platform

Sarkaar Saathi helps citizens discover government schemes, understand eligibility, prepare documents, and navigate government services through multilingual AI-powered guidance across **English**, **Telugu (తెలుగు)**, and **Hindi (हिन्दी)**.

> **Important Disclaimer:** Sarkaar Saathi is an independent informational citizen-guidance platform prototype. It is **not affiliated with, endorsed by, or operated by the Government of India or any State Government**. Citizens cannot submit government applications, pay statutory fees, or obtain official certificates directly through this site — every workflow guides preparation and links directly to verified official government portals (`.gov.in` / `.nic.in`).

---

## Key Capabilities

- **Saathi AI Assistant (`/assistant`)**: Natural-language Q&A grounded strictly in verified document guides, update rules, and welfare scheme data with official citations, follow-up context tracking, automatic provider fallback, and strict PII/prompt-injection protection.
- **Smart Citizen Journey Engine (`/journey`)**: Generates an interactive, trackable **7-step guidance workflow** from plain-language citizen goals with optional non-PII browser `localStorage` persistence and contextual follow-up chat.
- **Government Scheme Finder (`/schemes`)**: Covers **17 verified Central and Andhra Pradesh welfare schemes** across 10 beneficiary categories (`11 Central · 6 AP`) with a non-sensitive 5-attribute eligibility matcher, transparent verification statuses (`verified`, `requires-confirmation`, `outdated`, `unavailable`), and internal checklist/guide deep links.
- **18 Document Guides (`/documents`, `/documents/[slug]`)**: Full citizen-readable documentation for Aadhaar, PAN, Voter ID, Driving Licence, Passport, Birth/Death/Income/Caste/EWS/Residence/Domicile/Marriage/Legal Heir/Disability/Study/Bonafide Certificates, and Land Records.
- **Document Lifecycle & Update Explorer (`/updates`, `#update-explorer`)**: Structured permission status (`Permitted`, `Permitted with Conditions`, `Limited / Exception Only`, `Not Permitted`), required proofs, fees, timelines, maximum update limits, waiting periods, and exceptions.
- **Smart Intent Search**: Cross-lingual search engine supporting English, Telugu, and Hindi (Devanagari) with synonym expansion and intent classification (`apply`, `update`, `correct`, `download`, `renew`, `replace-lost`, `check-status`).
- **Smart Readiness Checklist (`/checklist`)**: Printable, interactive preparation checklists across all 18 documents, with State/District note awareness.
- **Government Office Locator (`/offices`)**: Interactive filterable preview map and directory of 12 demonstration civic centres across Nellore, Tirupati, and Guntur districts.

---

## Tech Stack

- **Framework:** Next.js 16.5 (App Router, Turbopack, Cache Components)
- **Language & Styling:** TypeScript (`strict: true`), React 19, Tailwind CSS v4, `lucide-react`
- **Testing & Accessibility:** Vitest + React Testing Library + jsdom, Playwright E2E (Desktop Chromium + Mobile Chrome), `@axe-core/playwright` (WCAG 2.1 AA)

---

## Environment Configuration

Copy `.env.example` to `.env.local` for local development or configure server environment variables on Vercel:

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `SAATHI_AI_PROVIDER` | No | `auto` | Provider mode: `auto`, `openai`, `gemini`, or `demo` |
| `OPENAI_API_KEY` | Optional | — | Server-only API key for OpenAI / OpenAI-compatible models |
| `OPENAI_MODEL` | Optional | `gpt-4o-mini` | Model ID when using OpenAI provider |
| `OPENAI_BASE_URL` | Optional | `https://api.openai.com/v1` | Base URL for OpenAI-compatible endpoints |
| `GEMINI_API_KEY` | Optional | — | Server-only API key for Google Gemini REST API |
| `GEMINI_MODEL` | Optional | `gemini-2.5-flash` | Gemini model ID |
| `NEXT_PUBLIC_SITE_URL` | Optional | `http://localhost:3000` | Canonical base URL used for SEO metadata, `robots.txt`, and `sitemap.xml` |

> **Demo Mode & Automatic Fallback:** When no live API keys are configured (or `SAATHI_AI_PROVIDER=demo`), `/api/saathi-ai` runs deterministically via `DemoKnowledgeResponder` backed strictly by the verified local knowledge base. When a live provider returns HTTP errors, malformed JSON, empty responses, or times out, `runSaathiAssistant()` automatically falls back to the verified knowledge responder and notifies the user cleanly.

---

## Security & Privacy Architecture

- **Zero PII Collection:** Never requests Aadhaar numbers, PAN numbers, passwords, OTPs, CVVs, or bank details. Client and server guards block 12-digit Aadhaar-like numbers, PAN patterns, 10+ digit numbers, credential disclosures (EN/TE/HI), and prompt-injection patterns.
- **Bounded API Validation (`/api/saathi-ai`):** Enforces `application/json` content type (`415`), strict 16 KB raw payload size ceiling (`413`) prior to JSON parsing, control-character sanitization, bounded history slicing, and output redaction (`sanitizeAiOutput`).
- **Rate Limiting:** Sliding-window per-client limiter (`20` requests / `60s`) prioritizing trusted reverse-proxy headers (`x-vercel-forwarded-for`, `cf-connecting-ip`, rightmost `x-forwarded-for`) with `429 Retry-After` and `X-RateLimit-*` headers. *(Note: this in-memory limiter operates per serverless instance; multi-region distributed rate limiting can be added via Redis/Upstash if scaled to high traffic.)*
- **Security Headers (`next.config.ts`):** `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Resource-Policy`, and production `Strict-Transport-Security`.

---

## Local Development & Verification

```bash
npm install
npm run dev
```

Run the full verification suite:

```bash
# TypeScript type checking
npx tsc --noEmit

# ESLint
npm run lint

# Vitest unit & integration suite
npm test

# Production build
npm run build

# Playwright E2E + axe-core WCAG 2.1 AA checks (desktop & mobile)
npm run test:e2e
```

---

## Deploying to Vercel

1. Push the repository to GitHub/GitLab/Bitbucket and import it into Vercel.
2. Add optional server-only environment variables (`SAATHI_AI_PROVIDER`, `GEMINI_API_KEY` or `OPENAI_API_KEY`) in **Project Settings -> Environment Variables** — never expose API keys with `NEXT_PUBLIC_`.
3. Vercel automatically detects Next.js (`npm run build`).
