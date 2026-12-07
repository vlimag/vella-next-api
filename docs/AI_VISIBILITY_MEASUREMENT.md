# Vella: AI discovery measurement

Prepared December 7, 2026. This is a measurement guide, not evidence of rankings,
AI mentions or new customers. Paid campaigns remain paused. Do not change app
onboarding, subscription terms or acquisition budgets as part of these checks.

## What the website now measures

The first-party `landing_viewed` and `store_cta_clicked` events can contain four
additional fixed source codes: `ai_chatgpt`, `ai_claude`, `ai_perplexity`,
`ai_copilot`. Existing sources remain valid. Classification uses approved referrer
hosts or one allowlisted `utm_source` value. An approved UTM takes precedence on
the initial landing; an already saved first touch takes precedence thereafter.
Unknown, duplicate or over-2,048-character query input falls back to the ordinary
referrer classification. Raw URLs, queries, prompt text and private prayers are
never persisted by this classifier. Legacy/corrupted storage remains bounded.

These are observed/declared sources, not authenticated platform endorsements.
UTMs can be copied or spoofed; referrers can be missing. A visit without a
recognizable signal stays direct/referral. A web session identifier is not a
verified unique person. Browser reloads can create new event-session identifiers.

Historic generic referral/direct events cannot be reliably relabeled. Compare
only cohorts after the verified production deployment in the release receipt.
Browser QA used an invalid local service key, so its events could not enter the
production analytics store.

## Preserve the app contract

AI detail is retained in website events. Outgoing Google Play Install Referrer
payloads intentionally normalize these four sources to the existing `referral`
code. Public content codes and CTA placements are unchanged. About pages use
the existing `other` content class. Older app releases continue to parse the
same vocabulary; this phase needs no OTA or native build.

Consequently this phase measures AI-attributed website visits and store clicks,
not deterministic AI-to-install/subscription attribution. iOS store clicks also
do not establish which person subsequently installed or purchased. Do not
present these events as subscriptions or platform mention counts.

Plain official-listing references in the About/editorial page are intentionally
not conversion buttons and emit no homepage CTA ID or Play campaign payload.
Only the instrumented conversion CTAs contribute to `store_cta_clicked`.

## Platform-side visibility

- **ChatGPT:** [Business Hub](https://chatgpt.com/business-hub/) can provide
  aggregated mentions, website clicks and discovery topics for eligible verified
  businesses, subject to privacy thresholds. The owner must verify Vella's
  eligibility and representation. No profile has been claimed, agent published,
  terms accepted or advertising enabled by this code release. Missing insights
  are not proof of zero mentions. Claiming does not guarantee higher placement.
  See [the launch](https://openai.com/index/introducing-businesses-chatgpt/) and
  [eligibility](https://openai.com/business/businesses-in-chatgpt/).
- **Google:** inspect the [Generative AI performance report](https://support.google.com/webmasters/answer/16984139)
  for AI Overviews/AI Mode. It can be absent when there are insufficient
  impressions. This is not ChatGPT, Claude or Gemini-app usage data.
- **Bing/Copilot:** use [Bing Webmaster Tools AI Performance](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/)
  for citations and cited pages on supported experiences. Do not extrapolate
  its totals to all other AI products. Topics Portfolio requires sufficient data.
- **Claude:** no equivalent comprehensive publisher-mention dashboard was verified
  during this audit. Use identifiable referral traffic and clearly labeled sampled
  tests. Crawl requests are diagnostics, not evidence that a user saw a mention.

Do not enable training crawlers just to pursue search exposure. OpenAI separates
OAI-SearchBot from GPTBot; Anthropic separates Claude-SearchBot/Claude-User from
ClaudeBot. Public robots rules currently allow crawling except `/api/`; also
check real crawler failures/WAF logs if search discovery stalls. A request with
a spoofed user-agent is not proof that the verified crawler can reach the site.

## Reporting discipline

Review matched 28-day windows, separating country/language, branded/non-branded
queries, landing pages and operator/test traffic. Keep five metrics separate:
platform mentions, platform citations, website visits, store clicks, and
store-verified external subscriptions. Show insufficient data as unavailable,
not zero. Honor the existing operator reporting controls and small-cohort limits.

For an authorized operator performing a read-only database check, this aggregate
uses only Vella's fixed public event codes, a finite window, and suppresses source
groups with fewer than 20 distinct page-session identifiers. It is not a customer
count and must not be joined to private spiritual content or other apps' schemas:

Bind `release_at` to the verified production deployment timestamp from the release
receipt (for example, with psql's `\set release_at 'timestamp from receipt'`).
The current website producer does not set `traffic_type`: report its NULL rows as
`unmarked`, not certified production/external traffic. Exclude explicitly tagged
tests; even `producer_marked_production` is only a producer label, not proof that
the visitor is not the operator. Apply known test/operator exclusions where available.

```sql
select properties ->> 'source' as source,
       case when traffic_type is null then 'unmarked'
            else 'producer_marked_production' end as traffic_cohort,
       count(*) filter (where event_name = 'landing_viewed') as landing_events,
       count(*) filter (where event_name = 'store_cta_clicked') as store_click_events
from faith_harbor.growth_analytics_events
where platform = 'web' and app_version = 'site' and traffic_type is distinct from 'test'
  and received_at >= greatest(now() - interval '28 days', :'release_at'::timestamptz)
  and received_at < now()
  and event_name in ('landing_viewed', 'store_cta_clicked')
  and properties ->> 'source' in ('ai_chatgpt', 'ai_claude', 'ai_perplexity', 'ai_copilot')
group by properties ->> 'source', traffic_type
having count(distinct install_id) >= 20;
```

The read-only fixture in `tests/fixtures/aiVisibilityCohorts.sql` can be prepended
to this query after replacing the table with `fixture_events` and binding the
release time to `now() - interval '30 minutes'`. It must return 20 unmarked
ChatGPT landing events/one click and 20 producer-marked Claude landing events;
explicit test and pre-release rows must be absent. It creates no tables or data.

## Optional manual prompt sample

Use a fixed small set of product-intent questions, such as “Qual aplicativo tem
um diário de oração privado?”, “Como criar uma rotina curta de leitura bíblica?”
and “O que a Vella oferece e quem a opera?”. Keep branded and unbranded questions
separate. Record date, product/model, locale, search-enabled status, whether Vella
is mentioned, cited URL and material factual errors. Use clean independent chats;
do not provide private prayers or seed the answer with marketing assertions.

Repeat consistently, but label the result “share of this prompt sample,” never
“share of all ChatGPT/Claude conversations.” API benchmarks are not equivalent to
consumer app behavior. No paid API calls, recurring automation or external posts
are authorized or created by this release.

## Content and schema guardrails

`/about` and localized equivalents identify the actual operator and editorial
boundaries. Corporate guide bylines link there. Do not add named reviewer credits,
credentials, human-review dates, fake ratings, prices or social profiles without
evidence. Existing guide bodies/publication dates and store economics are retained.
Google does not require special AI schema or llms.txt for AI search exposure:
[current guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).
