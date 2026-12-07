-- Read-only fixture. Replace the report's qualified event-table reference with
-- fixture_events and its release_at bind with (now() - interval '30 minutes').
-- Expected: 20 unmarked ChatGPT landings/1 click and 20 producer-marked Claude
-- landings. Explicit test traffic and pre-release traffic must not appear.
with fixture_events as (
  select 'web'::text platform, 'site'::text app_version,
         null::text traffic_type, now() - interval '10 minutes' received_at,
         'landing_viewed'::text event_name, 'unmarked-' || n::text install_id,
         '{"source":"ai_chatgpt"}'::jsonb properties
  from generate_series(1, 20) n
  union all
  select 'web', 'site', null, now() - interval '5 minutes',
         'store_cta_clicked', 'unmarked-1', '{"source":"ai_chatgpt"}'::jsonb
  union all
  select 'web', 'site', 'production', now() - interval '10 minutes',
         'landing_viewed', 'marked-' || n::text, '{"source":"ai_claude"}'::jsonb
  from generate_series(1, 20) n
  union all
  select 'web', 'site', 'test', now() - interval '10 minutes',
         'landing_viewed', 'test-' || n::text, '{"source":"ai_perplexity"}'::jsonb
  from generate_series(1, 20) n
  union all
  select 'web', 'site', null, now() - interval '1 hour',
         'landing_viewed', 'before-' || n::text, '{"source":"ai_copilot"}'::jsonb
  from generate_series(1, 20) n
)
