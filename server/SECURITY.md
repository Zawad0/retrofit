# Security and deployment notes

## MongoDB Atlas network access

1. Find the deployed API host's **outbound/egress IP** (the address Atlas sees for database connections). A frontend host's IP is not the value to allow. For local development, find each developer machine's current public egress IP.
2. In Atlas, open **Security → Network Access → IP Access List** and inspect the existing entries. Record the current list before changing it so you can restore a working rule if needed.
3. Add the exact fixed egress IP as a `/32` entry (or the smallest CIDR range the host requires). Add developer IPs only when direct local database access is needed. If the API host rotates egress addresses, configure a static egress gateway or Atlas private networking first.
4. Wait for the new entry to become active, then verify the API can connect and perform a normal read/write health check. Verify an address outside the allowlist cannot connect, if you have a safe test host.
5. Remove `0.0.0.0/0` and any stale or unnecessary entries only after the allowed API path is confirmed. This entry permits connections from every IPv4 address.
6. Keep the database user limited to the required database and read/write role. Rotate its password if it was ever committed or shared.
7. Keep `MONGODB_URI`, JWT secrets, Stripe secret and webhook keys in the host's secret manager; never put them in `client/.env` or commit real values.

Atlas network access is configured in the Atlas console; this repository cannot prove or change the live project IP list. Recheck the Atlas list after deployment or any hosting/network change.

## Stripe local setup

Set `STRIPE_SECRET_KEY` on the server and `VITE_STRIPE_PUBLISHABLE_KEY` in `client/.env`. Set `STRIPE_WEBHOOK_SECRET` from the listener below. Run `stripe listen --forward-to localhost:5000/api/payment/webhook`, then send a test event with `stripe trigger payment_intent.succeeded`. Register `/api/payment/webhook` in the production Stripe Dashboard and subscribe to `payment_intent.succeeded` and `payment_intent.payment_failed`.

Payment totals are recalculated using MongoDB product prices. Webhook signatures are verified against the raw request body and the intent is matched back to its order before payment status changes. Never mark an order paid from a browser response alone.

## CORS and rate limiting

Set `CLIENT_ORIGINS` to a comma-separated allowlist of exact deployed frontend origins. Avoid wildcard origins. Login, signup and register routes have a per-IP limit; adjust the threshold only after reviewing real traffic and proxy configuration. If deployed behind a trusted reverse proxy, configure Express `trust proxy` for that proxy specifically before relying on client IP rate limiting.
