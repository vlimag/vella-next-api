# Vella AI discovery foundation

## Intent and scope

Implement the first phase approved in chat on December 7: distinguish identifiable
AI-origin website visits/store clicks and make Vella's identity/editorial boundaries
clear. This does not promise rankings, platform mentions or subscriptions.

## Approaches

1. Recommended: extend the existing privacy-safe web event pipeline and existing
   Next.js pages/JSON-LD. Preserve the native attribution vocabulary at store links.
   This is the smallest compatible change and requires no new analytics vendor.
2. Add a third-party AI visibility vendor: not selected; additional cost and sampled
   estimates would not fix our own attribution gap.
3. Rewrite content or add AI-only markup at scale: not selected; existing JSON-LD,
   sitemap and llms.txt already exist and no ranking benefit is guaranteed.

## Behavior

- New web-only source codes: `ai_chatgpt`, `ai_claude`, `ai_perplexity`, `ai_copilot`.
- Recognize exact approved domains/subdomains and a small fixed UTM-source alias
  list. Never retain URLs, searches, arbitrary UTMs, prompts or prayer content.
- Preserve a valid saved first touch; unknown/malformed/oversized query input must
  fall back to ordinary referrer classification. Treat source as observed/declared
  attribution, not proof of a platform recommendation or a unique human visitor.
- Keep queue/API validation strict. Map AI sources to legacy `referral` only when
  building outgoing Play attribution, so existing app releases remain compatible.
- Add localized `/about` pages in all eight existing languages, using the current
  page shell/styles, identifying Madai Tecnologia LTDA and linking support, app
  listings and editorial standards. Link this page from the footer and guide byline.
- Explain AI assistance/Scripture boundaries and corrections honestly. Do not add
  named reviewers, credentials, review dates or human-review claims without evidence.
- Strengthen consistent organization/app/publisher identity in visible copy and
  JSON-LD. Use only existing verified app-store URLs; invent no social profiles,
  ratings, product prices, awards or affiliation.
- Add the new pages to sitemap/alternates and llms.txt. Preserve existing canonical
  URLs, article bodies/publication dates, pricing and availability behavior.
- Document measurement: platform dashboards where eligible, coarse website counts,
  and an optional manual fixed-prompt sample. Distinguish mentions, citations, visits,
  store clicks and subscriptions; no historical AI totals can be reconstructed.

## Boundaries and verification

No mobile changes/OTA, campaigns, store-console changes, new devotional articles,
Supabase schema changes, dependency upgrades or business-profile claims. Business
Hub verification remains an owner-controlled external step, not a code prerequisite.
Read-only inspection of the configured shared Supabase project was limited to
`faith_harbor` analytics function/constraint metadata; the live properties validator
accepted all four new source strings without data writes.

Require RED-to-GREEN attribution/queue/API tests, actual localized page rendering,
metadata/sitemap/schema checks, full API suite/typecheck/build, browser QA, and a
fresh source review. Release only from clean tested pushed main; verify live Vercel
commit and report clean divergence, or hand off the tested changes if not publishing.
