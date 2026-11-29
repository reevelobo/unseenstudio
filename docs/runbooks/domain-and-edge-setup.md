# Domain and edge setup runbook (India, low cost)

Status: plan only. Nothing has been bought or configured.
Facts were checked on 2026-10-27. Registrar prices come from third-party comparison pages and registrar promos, so confirm the **renewal** price at checkout. Cloudflare plan details come from developers.cloudflare.com; plan prices come from third-party pages and need confirming on cloudflare.com/plans.

Goal: a real domain, on Cloudflare DNS, with DDoS mitigation, a WAF and bot protection in front of the OpenShift deployment.

## 1. What to buy

| Option | Where | Cost pattern | Notes |
|---|---|---|---|
| `.in` | Indian registrar (GoDaddy India, Hostinger, BigRock, HostAsia, others) | Promo first year often Rs 99-499; renewal Rs 700-1,150 incl. 18% GST | Cheapest first year. Cloudflare Registrar does **not** support `.in` (checked on Cloudflare's TLD policy page). Keep the domain at the registrar and move only the nameservers to Cloudflare. |
| `.com` / `.org` / `.net` | Cloudflare Registrar | At-cost wholesale price, roughly USD 10-11 per year for `.com` (check live), same price on renewal | No upsells, no renewal jump, free WHOIS redaction. Needs an international-payment-enabled card. |

Recommendation: if the name you want is free as a `.in`, buy it for **1 year** from a reputable Indian registrar, then plan its renewal price (about Rs 700-1,150/year) as the real yearly cost. Ignore multi-year Rs 1-9 promos unless the renewal price is shown and acceptable. If you prefer predictable cost and no upsells, `.com` at Cloudflare Registrar is the alternative.

## 2. Buying it the right way (checklist)

- Create the registrar account with a mailbox you will keep long term, a strong unique password and 2FA **before** buying.
- Registrant details must be real (name, address, phone); wrong details can get a domain suspended.
- Decline every add-on: hosting, email, SSL certificate, "SiteLock"-style security, premium DNS. Cloudflare provides DNS, TLS and security for free.
- Keep **domain privacy / WHOIS redaction** on (free or cheap at most registrars; free on Cloudflare).
- Turn on **registrar lock** (transfer lock). Keep auto-renew on and a payment method valid; set a calendar reminder 30 days before expiry.
- Check the price **including 18% GST**, and what the renewal is.
- Do not use the registrar's DNS, parking or "website builder" defaults.
- Save the invoice. If this will be a business, use the business details/GSTIN so GST can be claimed.

## 3. Put DNS on Cloudflare

1. Create a Cloudflare account (2FA on). Add the domain on the **Free** plan.
2. Cloudflare shows two nameservers. At the registrar, replace the nameservers with those two. Wait until Cloudflare reports the site as Active (minutes to a few hours).
3. Enable DNSSEC in Cloudflare, then add the DS record it shows at the registrar (for `.in`, in the registrar's DNSSEC section).
4. SSL/TLS: set mode **Full (strict)**, enable **Always Use HTTPS**, minimum TLS 1.2.

## 4. Connect Cloudflare to the host

Note: the owner's cluster is the Red Hat Developer Sandbox, a 30-day evaluation environment whose pods are removed after 12 continuous hours (Red Hat FAQ). Use it for development and staging only; do not point the production domain at it. The steps below apply to whichever production host is chosen (OpenShift or a plain container host). Option A (Tunnel) is the realistic one on the sandbox; custom Route hostnames there are unconfirmed.

Pick one. The first is preferred.

**A. Cloudflare Tunnel (recommended).** Deploy `cloudflared` as a Deployment in the cluster. It opens an outbound connection to Cloudflare and forwards `yourdomain/` and `yourdomain/api` to the frontend and backend Services. No inbound port or public origin exists to bypass the WAF, and it works even if you cannot control the cluster's public IP or firewall. The tunnel token is a Secret (see design doc section 5). Hostname routing (`/` and `/api/`) is configured in the tunnel's public hostname rules or its config file.

**B. Proxied DNS to the OpenShift router.** Create a Route with `host: yourdomain` and `insecureEdgeTerminationPolicy: Redirect`, add a proxied (orange cloud) CNAME/A record to the router's address, install a Cloudflare Origin CA certificate on the Route, and restrict the origin to Cloudflare (Authenticated Origin Pulls plus a firewall allowlist of Cloudflare IP ranges). Needs a cluster that allows custom Route hostnames and a reachable router IP; managed sandboxes often do not.

Either way the backend takes the client IP from `CF-Connecting-IP` and trusts it only from Cloudflare (or the `cloudflared` pod), and `PublicBaseUrl` and `AllowedHosts` are set to the new domain.

## 5. Cloudflare security baseline (Free plan)

- **DDoS:** automatic and always on for all plans; verify in Security > Events that it is not paused.
- **WAF:** enable the Free Managed Ruleset. Add custom rules (the Free plan has a small fixed number): Managed Challenge on `/api/v1/auth/register`, `/api/v1/auth/forgot-password` and `/api/contact` for visitors flagged as bots; block known-bad paths (`/wp-admin`, `/.env`, `/.git`).
- **Rate limiting:** the Free plan allows one rule. Use it on the login path (for example roughly 10 requests per 10 seconds per IP); confirm the exact period and block-duration limits shown in the dashboard. In-app limits (design doc 1.6, 3.6) do the finer work.
- **Bots:** turn on **Bot Fight Mode** (detects simple bots and headless browsers and issues a challenge). Optionally turn on Block AI bots.
- **Turnstile:** create a free widget for the registration, reset and contact forms; add the domain to its hostname list.
- **Caching:** add a cache rule to bypass `/api/*`; the app also sends `Cache-Control: no-store` on auth routes.
- **Email DNS records** (when mail is configured) must be **DNS only** (grey cloud).
- Check Cloudflare's terms before launch: the site serves large local media (`.glb`, `.ktx2`, `.webm`, `.m4v`) and serving large non-HTML media through the free CDN may be restricted. Verify, and plan R2 or Stream for large video if needed.

## 6. Free vs paid, and what "bot scoring" really means

- Free: unmetered DDoS mitigation, Free Managed Ruleset, a few custom rules, 1 rate limit rule, Bot Fight Mode, Turnstile.
- Pro (about USD 20 per month billed annually or 25 monthly, per third-party pages; verify): adds the Cloudflare Managed and OWASP Core rulesets, more custom and rate-limit rules, and **Super Bot Fight Mode** (allow, block or challenge definitely-automated traffic, verified-bot controls, JavaScript detections).
- Business: Super Bot Fight Mode also covers "likely automated" traffic.
- A per-request **numeric bot score** (usable in rules as a field) is part of **Bot Management**, an Enterprise add-on. The Cloudflare docs checked for this runbook do not show it on Free, Pro or Business. It is not planned.
- Practical stance: launch on Free with Bot Fight Mode, Turnstile and in-app limits. Move to Pro when there is real traffic or abuse.

## 7. After the domain is live

1. Set `PublicBaseUrl` and `AllowedHosts` to the domain and redeploy.
2. Register OAuth redirect URIs `https://<domain>/api/v1/auth/external/{provider}/callback` for Google, Microsoft and GitHub (separate OAuth apps per environment).
3. Add the domain to the Turnstile widget.
4. Configure email DNS: SPF, DKIM, DMARC (start with `p=none`, move to `quarantine` after clean reports) with the chosen mail provider.
5. HSTS: start with a short `max-age` (300 s), confirm everything works over HTTPS, then raise it. Add `includeSubDomains` only when every subdomain is HTTPS; no preload until it is deliberate.
6. Run the verification checklist below.

## 8. Verification checklist

- `dig NS yourdomain` returns Cloudflare nameservers; DNSSEC shows as valid.
- The origin is not reachable except through Cloudflare (direct request to the router IP fails; with a Tunnel there is no public origin).
- `curl -I https://yourdomain/` shows the security headers from design doc 3.5.
- A request with a forged `Host` header is rejected; a forged `X-Forwarded-For` or `CF-Connecting-IP` from outside Cloudflare is ignored.
- A burst of login attempts hits the Cloudflare rate-limit rule and then the in-app limiter.
- Registration without a valid Turnstile token is rejected.
- The registrar shows the lock on, auto-renew on, and a renewal reminder is set.
