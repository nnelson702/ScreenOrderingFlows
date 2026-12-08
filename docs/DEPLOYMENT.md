# Deployment and retirement

Public ordering closed on December 7, 2026 (Pacific time). This document applies to the Helpful ACE Screen Ordering Flow.

## Verified shutdown

| Resource | State |
| --- | --- |
| Vercel project `screen-ordering-flows` | Paused. The custom domain `screens.helpful.place` and the project’s `.vercel.app` address returned HTTP 503 with `DEPLOYMENT_PAUSED`. |
| Cloudflare storefront `screen-ordering-flow` | The root Wrangler configuration deploys `retired.js`. All paths return HTTP 410 and direct existing customers to their store. |
| Cloudflare API `screen-ordering-api` | The API Wrangler configuration deploys `retired-api.js`. Quote, staff and vendor paths return HTTP 410. Only POST requests to `/api/stripe/webhook` reach the original signature-verifying payment handler for reconciliation. |
| Cloudflare version URLs | Both Wrangler configurations disable them. The previous production version URLs returned HTTP 404. |
| Supabase project `ScreenQuotes` | The `close_helpful_ace_quote_intake` migration blocks inserts on `public.quotes`. Existing records are available to authorized operators for fulfillment and reconciliation. |
| Parent-site page | `https://www.helpful.place/screens` embeds the retired Cloudflare storefront. The parent page can still load while its ordering form is closed. |

Verify closure with read-only requests to the public homepage, the storefront Worker and the API quote route. The original application files remain in Git history and in this repository. The last application commit before retirement was `45be69cf29e7d1d4dfa8021d989de4d8452ca219`.

## Retirement checklist

1. Reconcile orders that are marked paid and still in production or ready against store and vendor records. Keep any private customer and financial records in an access-controlled system.
2. Confirm outstanding payment events in the legacy Stripe account. Once reconciled, disable the endpoint for this application and retire its remaining payment handler.
3. Remove the order embed and store links, printed flyers and job aids. Remove the legacy subdomain’s DNS record before releasing its hosting assignment.
4. Archive the dedicated Apps Script error logger after confirming its ownership and other callers. Retire dedicated Worker credentials, staff access and sessions after handoff. Check credential ownership before revocation.
5. Export and verify the required order, line-item and audit records before decommissioning the dedicated database and hosting projects. Archive this repository after removing deployment connections.
