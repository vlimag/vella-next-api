# AI Discovery Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Measure identifiable AI website acquisition and publish truthful localized identity/editorial information without changing the app.

**Architecture:** Reuse the existing website queue, analytics validation, Next.js page shell and structured-data builders. New source codes are web-only; outgoing store attribution retains its legacy vocabulary.

**Tech Stack:** Next.js 15, React, TypeScript, Vitest, existing Supabase JSONB analytics and Vercel.

**Spec:** `docs/superpowers/specs/2026-12-07-ai-discovery-foundation-design.md`

## Global Constraints

- No mobile changes/OTA, campaigns, store-console changes, new devotional articles, Supabase schema changes, dependency upgrades or business-profile claims.
- Never retain URLs, searches, arbitrary UTMs, prompts or prayer content.
- New web-only source codes: `ai_chatgpt`, `ai_claude`, `ai_perplexity`, `ai_copilot`.
- All eight current locales; current Next.js/Vercel setup and existing visual language.
- No invented human review, credentials, ratings, prices, social profiles or affiliations.
- Production releases only from clean tested pushed main, with live commit verification.

## Review Focus

- Lookalike domains, credentials in URLs and unknown/duplicate/oversized UTM parameters cannot create arbitrary source codes.
- Valid old first-touch storage and outbox entries survive; corrupted storage never blocks navigation.
- AI web events reach queue/API validation while existing mobile parsers receive only legacy store codes.
- Every localized trust page/footer/byline has valid canonical/alternate links and real publisher identity; no implied human review.
- An observed/declared referral is never reported as a platform mention, verified customer or full-funnel attribution.

### Task 1: Privacy-safe AI web attribution

**Files:** `lib/site/config.ts`, `lib/site/webAttribution.ts`, `components/site/storeCtaClient.ts`; tests in `tests/webAttribution.test.ts`, `tests/webGrowthQueue.test.ts`, `tests/growthAnalytics.test.ts`, `tests/site.test.ts`.

**Interfaces:** Preserve `firstTouchContext(pathname, referrer, storage?)` with optional fourth `search` argument. `WebFirstTouch.source` gains the four fixed codes. `playStoreCampaignUrl(placement, context?)` converts these to `referral` for the store payload only. Existing queue/API validation consumes the shared source vocabulary.

- [ ] Write table-driven failing tests for approved hosts and UTM aliases, malformed/lookalike/oversized/duplicate inputs, preserved first touch, and legacy Play payloads.
- [ ] Run `bunx vitest run tests/webAttribution.test.ts tests/webGrowthQueue.test.ts tests/growthAnalytics.test.ts tests/site.test.ts --maxWorkers 1 --no-file-parallelism`; confirm new assertions fail for missing behavior.
- [ ] Implement bounded classification, pass current query at the browser boundary, extend fixed vocabulary, and normalize Play output only. Keep raw inputs out of storage/events.
- [ ] Run the targeted tests then full `bunx vitest run --maxWorkers 1 --no-file-parallelism`; require all green. Commit intended files.

### Task 2: Localized identity and editorial transparency

**Files:** create `lib/site/about.ts`, `app/[locale]/about/page.tsx`; modify `components/site/Footer.tsx`, `app/[locale]/blog/[slug]/page.tsx`, `lib/site/homeStructuredData.ts`, `lib/site/applicationStructuredData.ts`, `app/sitemap.ts`, `app/llms.txt/route.ts`; tests in `tests/siteDiscovery.test.ts`, `tests/applicationStructuredData.test.ts` and new `tests/siteIdentity.test.ts`.

**Interfaces:** `getAboutCopy(locale)` supplies typed localized title/description/sections/byline text; one localized `/about` route holds identity and editorial standards. Organization JSON-LD shares the existing `/#organization` ID; application remains `/#app`. Footer and corporate guide byline link to that route.

- [ ] Add failing tests rendering the actual page/footer/article output for every locale; verify operator/contact/store links, no invented Person/reviewer claims, localized canonicals/alternates and new sitemap URLs.
- [ ] Run the new tests; confirm failures correspond to missing page/identity behavior.
- [ ] Implement concise localized copy using existing page-shell styles and verified operator/store constants. Preserve article bodies/dates and subscription terms. Enrich actual entity relationships, not unsupported rich-result fields.
- [ ] Run targeted tests, full suite, `bun run typecheck`, and `bun run build`; commit intended changes.

### Task 3: Measurement handoff and release verification

**Files:** create `docs/AI_VISIBILITY_MEASUREMENT.md`; update `docs/GROWTH_PLAYBOOK_BR_ANDROID.md`; release receipt under the workspace's existing `release-receipts/` directory.

**Interfaces:** Document new source labels, measurement start/release, old-data limits, approved dashboard links and owner-only Business Hub verification. No credentials or private prompt/user data.

- [ ] Document how to distinguish platform mentions/citations from web visits/store clicks; no automatic jobs, paid API benchmarks or profile claims.
- [ ] Run full suite/typecheck/build and inspect actual desktop/mobile-width localized trust pages, guide links and store URLs in the browser without deliberately firing production tracking.
- [ ] Obtain one fresh whole-change source review; fix important findings with RED-to-GREEN tests.
- [ ] Integrate only intended tested changes into main, push, verify clean `0/0` divergence, and publish through the established Vercel workflow only when release authorization is confirmed.
- [ ] Verify live deployment commit/status and localized pages/schema; record exact IDs, tests, limits and untouched mobile state.
