# Ollie on Cloudflare

## Status

Cloudflare authorization is complete and the backend is enabled. The user saved the encrypted model key under `Isabels-Portfolio`; `OPENAI_KEY_SECRET` selects this binding without copying or exposing its value. `/health` confirms `ready: true`. After the user added API credits, a supervised request returned HTTP 200 with a grounded design-systems answer. The frontend deployment uses this verified backend. Automated tests use fake keys and make no real model calls.

The portfolio stays on GitHub Pages. Do not move its DNS or hosting to set this up.

The backend is deployed at `https://isabel-ollie.isabel-solis-portfolio.workers.dev`. Cloudflare's official skills and authenticated MCP connection are available. Deployment preserves the existing secret and budget ledger.

## What to create

1. Create a free Cloudflare account at https://dash.cloudflare.com/sign-up and verify its email. Workers and SQLite-backed Durable Objects support a free plan. Do not upgrade to Workers Paid for this pilot.
2. Sign in to https://platform.openai.com/ with your OpenAI login. ChatGPT subscription billing and API billing are separate. Create an API project named `Isabel Ollie` and a project-scoped key with the access needed to create Responses.
3. Add $5 in prepaid API credits, turn automatic recharge off, and enable an enforced provider spend limit where available. Alerts alone do not stop requests. Provider enforcement and prepaid cutoffs can lag, which is why the Worker has its own admission controls.
4. Do not put the OpenAI key in this chat, the repository, a `VITE_` variable, or GitHub Pages. It belongs in Cloudflare's encrypted Worker Secrets. An installed and authorized OpenAI Developers connection may assist with API setup; the capabilities must be checked after connection.

## Deployment

Use a working Node 22 installation and pnpm 10. Wrangler 4.173.1 is pinned in the project lockfile. From the repository root:

```sh
pnpm install --frozen-lockfile
PORTFOLIO_DISCOVERY=public pnpm build
pnpm exec wrangler login
pnpm exec wrangler deploy --config cloudflare/ollie/wrangler.jsonc
```

Wrangler login opens Cloudflare's authorization page. Complete it with your own account. Deployment updates `isabel-ollie` and its SQLite-backed `OllieBudget` Durable Object. For a fresh installation, set `AI_ENABLED=false` until its secret and spending controls are configured.

The existing deployment uses the secret named `Isabels-Portfolio`. To rotate the key, update that secret in Cloudflare Dashboard → Workers & Pages → isabel-ollie → Settings → Variables and Secrets. For a separate installation, add `OPENAI_API_KEY` as a **Secret**, not plain text, and remove or update `OPENAI_KEY_SECRET` in the configuration to match. Alternatively use the CLI's interactive secret prompt:

```sh
pnpm exec wrangler secret put OPENAI_API_KEY --config cloudflare/ollie/wrangler.jsonc
```

For authenticated usage reporting, create a separate random `ADMIN_TOKEN` secret through the same flow. Do not reuse the model key as that token.

Review the limits in `cloudflare/ollie/wrangler.jsonc`, change `AI_ENABLED` to `true`, and deploy again. Visit the printed Worker URL plus `/health`; it should report `ready: true`. Readiness confirms configuration, not a successful paid model call. A small supervised trial should confirm actual model access and answer quality before the frontend is activated.

Set the site's public backend URL, without `/chat`, in:

- Local `.env.local`: `VITE_OLLIE_API_URL=https://isabel-ollie.YOUR-SUBDOMAIN.workers.dev`
- The GitHub Actions workflow defaults to the deployed backend URL. The optional repository variable `OLLIE_API_URL` overrides it.

For local browser testing, run a local Worker with the origins in `.dev.vars.example`; the production Worker intentionally does not accept localhost origins. Rebuild the site to activate the frontend. The Worker must be deployed and ready before the frontend is published. The URL is public; it contains no credentials.

For automatic knowledge refreshes, configure GitHub Actions secrets `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` using an appropriately scoped Worker deployment token. Then set the repository variable `OLLIE_WORKER_DEPLOY_ENABLED=true`. This optional job deploys the Worker and newly built portfolio knowledge after successful checks. Without that flag, deploy Worker updates manually.

## Adjustable limits

Edit `cloudflare/ollie/wrangler.jsonc` and redeploy. Keep the settings in the repository: dashboard-only edits to these variables can be overwritten by a later deployment.

| Setting | Pilot default | Effect |
| --- | --- | --- |
| `AI_ENABLED` | `true` | Set to `false` and deploy to stop new AI calls |
| `OPENAI_KEY_SECRET` | `Isabels-Portfolio` | Name of the encrypted key binding; contains no credential |
| `MONTHLY_BUDGET_USD` | `5` | Shared monthly conservative cost allowance |
| `DAILY_BUDGET_USD` | `0.50` | Shared daily conservative cost allowance |
| `MAX_REQUESTS_PER_MONTH` | `1000` | Global monthly model-call ceiling |
| `MAX_REQUESTS_PER_DAY` | `200` | Global daily model-call ceiling |
| `MAX_REQUESTS_PER_MINUTE` | `10` | Global burst protection |
| `MAX_REQUESTS_PER_VISITOR_HOUR` | `12` | Per-IP-derived visitor hourly ceiling |
| `MAX_OUTPUT_TOKENS` | `800` | Total output allowance per response, maximum 1600 |

A zero budget or request allowance prevents new calls. Limits reset at UTC calendar boundaries. Existing usage is retained when a limit changes or the Worker restarts. Lowering a limit below already-counted usage blocks further calls; it cannot undo previous spending.

Inspect current counters using your optional admin secret (set the two shell variables privately first):

```sh
curl --fail --silent --show-error \
  -H "Authorization: Bearer $OLLIE_ADMIN_TOKEN" \
  "$OLLIE_WORKER_URL/admin/budget"
```

This returns monthly/daily conservative usage, request counts, and configured limits. It never returns visitor questions or API keys. The reporting endpoint requires authentication. Public chat cannot change limits.

## How the cutoff works

Every visitor and Worker instance uses one named Durable Object: `ollie-global-budget-v1`. Its storage transaction checks all limits and reserves the maximum estimated request cost **before** the model is contacted. Never rename that object, binding, Worker, or migration to reset counters during a billing period.

The model is pinned in code to `gpt-6-luna`; clients cannot select a model. Reviewed standard rates are $0.10/M input tokens and $0.50/M output tokens. The guard uses **twice those rates**, a loose UTF-8-byte upper bound on input tokens plus framing margin, and the entire output allowance. Valid usage returned by the provider settles that reservation using the same conservative rates. It is deliberately an overestimate of ordinary model cost, not a provider invoice. Price changes require review before changing this assumption.

There is one model call per admitted question, with no automatic retries, web search, image generation, paid retrieval tools, reasoning generation, or fallback models. Portfolio knowledge is built from public page content and bundled into the Worker. Relevant excerpts are selected locally through a precomputed keyword index to keep per-request CPU work small on the free plan. Recent conversation history and context are bounded.

Timeouts, network failures, invalid usage records, interrupted requests, and Worker restarts do not release uncertain reservations. A settlement is idempotent. Responses arriving after a calendar boundary settle the period in which their reservation was created. An unexpected usage overrun locks further paid calls for manual investigation.

If the quota is exhausted, the API returns a clear allowance message and optional portfolio/contact links without making a provider request. Rate-limit and temporary-failure responses are distinct. Browser New chat cancels the browser request, but an already-admitted upstream call may still finish and remains accounted for.

These controls govern the integration's admitted AI usage at its reviewed rate assumptions. They do not cap taxes, unrelated account usage, charges from other API keys, or a separate Cloudflare paid subscription. Keep a dedicated API project, provider limits, automatic recharge off, and the Cloudflare Free plan as additional controls. A determined bot can use a public endpoint and exhaust its allowance; CORS is not authentication. Global reservations and request ceilings protect the cost allowance even when per-visitor limits are evaded.

## Privacy and updates

Only submitted chat messages and a bounded recent history go to the Worker and OpenAI. Greetings, page navigation, and minimizing the panel make no model calls. OpenAI requests use `store:false`; provider retention policies still apply. No conversation text is stored in the budget ledger or intentionally logged. Failed provider calls emit only their HTTP status and an allowlisted error code; provider bodies, messages, and credentials are never logged. Hourly rate tracking stores a daily-rotating salted hash derived from the Cloudflare-provided IP, not the raw address.

`npm run build` prepares `cloudflare/ollie/knowledge.json` from generated public Markdown. It excludes repetitive service-area pages and the separate AI-reviewer greeting instructions. The file is ignored by git and is generated before Worker validation/deployment. Redeploy the Worker after portfolio content changes, or enable the optional deployment job. No résumé is inferred from unparsed PDF content.

## Verification

```sh
npm run check:ollie
node --test scripts/ollie-api.browser.mjs
pnpm exec wrangler deploy --dry-run --config cloudflare/ollie/wrangler.jsonc
```

Tests cover concurrent reservations, storage restarts, uncertain usage, settlement across month boundaries, duplicate settlements, daily/global/visitor quotas, disabled configuration, request validation, source grounding, conversation history, and the chat's budget response. Real model quality and paid billing still need verification after secure account access is available.

Official references:

- https://developers.cloudflare.com/durable-objects/get-started/
- https://developers.cloudflare.com/workers/platform/pricing/
- https://developers.openai.com/api/docs/quickstart
- https://developers.openai.com/api/docs/models/gpt-6-luna
- https://help.openai.com/en/articles/9186755-managing-projects-in-the-api-platform
- https://help.openai.com/en/articles/8264644-setting-up-and-managing-prepaid-api-billing
