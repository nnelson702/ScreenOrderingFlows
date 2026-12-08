# Deployment and retirement

Public ordering closed on December 7, 2026 (Pacific time). This record covers the Helpful ACE Screen Ordering Flow.

| Resource | Retirement configuration |
| --- | --- |
| Vercel project `screen-ordering-flows` | Production is paused. Automatic Git deployments are disabled in `vercel.json`. The legacy custom domain and project alias returned HTTP 503 with `DEPLOYMENT_PAUSED`. |
| Cloudflare Workers `screen-ordering-flow` and `screen-ordering-api` | Both configurations disable the public workers.dev route, version URLs, and observability. Both entrypoints serve only a closure response if invoked. The API has no callback exception and sends no email or database requests. |
| Legacy transactional email | The dedicated Resend key `screen-ordering-api` was revoked. |
| Legacy database `ScreenQuotes` | The migration `close_helpful_ace_quote_intake` rejects new quotes. Project hosting and billing status can be checked in the Supabase dashboard. |
| Parent-site page | `https://www.helpful.place/screens` embeds the former Cloudflare storefront. The owner of the parent website controls its page, links and DNS records. |

## Verification and archival

Check public availability with read-only requests to the retired hostnames. These should return the hosting provider's unavailable response. The original application is retained in Git history at `45be69cf29e7d1d4dfa8021d989de4d8452ca219`.

The storefront, staff portal, vendor packet links, and payment callback are retired together. Legacy order records contain private customer and transaction data. Keep those records in access-controlled storage and the public repository free of customer details. Coordinate removal of the old subdomain's DNS record before releasing its Vercel domain assignment.
