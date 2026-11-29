# Backend design (work in progress)

Status: draft, built up one module at a time. Nothing here is implemented yet.
Sections marked **[default]** are the assistant's calls, not yet confirmed by the owner.

## 0. Context and decisions so far

- Stack: .NET + Postgres, everything in containers, deployed on OpenShift (frontend and backend as separate deployments).
- Edge (owner decision): a purchased domain with DNS on Cloudflare (Free plan to start, Pro later). Cloudflare provides DDoS mitigation, the managed WAF ruleset, custom and rate-limit rules and Bot Fight Mode in front of the OpenShift router (HAProxy) or a Cloudflare Tunnel. A numeric per-request bot score is an Enterprise-only Bot Management feature and is not planned. Purchase and setup steps: `docs/runbooks/domain-and-edge-setup.md`. Postgres has no Route; only the backend may reach it (NetworkPolicy).
- Hosting (owner is on the Red Hat Developer Sandbox for OpenShift): per Red Hat's FAQ the sandbox is a 30-day trial for evaluation and experimentation, pods are removed after 12 continuous hours of running, and custom container images "may be automatically shut down". The FAQ does not state quotas, custom-domain support or an inactivity-deletion rule (unconfirmed). Therefore the sandbox is treated as **development/staging only**, with the database exported or backed up off-sandbox. The production host is undecided. Keep the backend portable: config and secrets via env/files, stateless app, health endpoints, migrations as a separate step, no dependency on OpenShift-only features beyond what a plain container platform offers.
- Production hosting (owner decision: Azure only; sizing is a **[default]** proposal): one Azure VM in Central India running single-node k3s, behind a Cloudflare Tunnel with no inbound ports (NSG denies all inbound; no Azure Bastion). Proposed size B2als_v2 (2 vCPU, 4 GB, x86), about ₹2,500/month all-in with Postgres in-cluster plus nightly dumps to Azure Blob; Azure Database for PostgreSQL Flexible Server (Burstable B1ms) adds about ₹2,000/month and gives point-in-time restore. Single node means no redundancy, so the cluster setup must be scripted and restorable from backups. Other Azure pieces: Key Vault for master secrets via managed identity, Azure Communication Services Email behind `IEmailSender`, a container registry (ACR Basic or GitHub's free one). Prices are third-party figures at about Rs 90 per USD and must be confirmed in the Azure calculator. SUPERSEDED by `2026-10-27-infrastructure-design.md`: the owner chose in-cluster Postgres on attached storage (no managed database), GitHub Container Registry, Tailscale instead of Bastion, and Terraform + Helm + Argo CD. The 4 GB sizing above is too small once Argo CD and the operators are included, and AKS system node pools cannot use B-series or small VMs, so the cluster option (AKS vs k3s on one VM) is open there.
- Environments (owner decision): development and UAT run free (local compose and the Developer Sandbox); production runs on a paid host. Each environment has its own database, secrets, OAuth apps and Turnstile keys; production secrets are never available to dev or UAT. Dev and UAT use the sandbox's default hostname unless a UAT subdomain is tunnelled through Cloudflare (optional, to rehearse WAF rules; the `cloudflared` image is a custom image, which the sandbox may shut down). Only production uses the purchased domain and the full Cloudflare edge. UAT data is disposable and reseeded; nothing in UAT is a backup of production.
- Email: with an owned domain, SPF/DKIM/DMARC can be set up, so a hosted SMTP/API provider sending from the domain works behind `IEmailSender`. Self-hosted mailcow stays possible but is not recommended (IP reputation, port 25). Provider not chosen yet.
- Registration is open to anyone (owner decision).
- Runtime: latest .NET (owner decision). The project is already `net10.0` (LTS); upgrade to the next release when it ships and the container base images exist.
- Sign-in (owner decision): SSO with a combination of Google, Microsoft and GitHub. Email+password accounts also remain, created through a registration page (details form + captcha) (owner decision, see section 1.9).
- Hand-built auth flows; crypto primitives come from vetted libraries (Argon2, ECDSA/HMAC), never hand-written.
- Domain (owner decision): a purchased domain, chosen for low cost in India (see the runbook), DNS on Cloudflare. Nothing may hardcode it: `PublicBaseUrl` is config. One config value, `PublicBaseUrl`, drives JWT `iss`/`aud`, email links and any CORS exception.
- Topology **[default]**: single origin, path-routed. `/` to the frontend service, `/api/` to the backend service. No CORS in production.
- Real client IP comes from `CF-Connecting-IP`, trusted only from Cloudflare's ranges (or the `cloudflared` pod when a Tunnel is used) via `ForwardedHeadersOptions`. The origin must not be reachable except through Cloudflare (Tunnel, or Authenticated Origin Pulls plus a firewall allowlist). If the router is reached directly, it sets `X-Forwarded-For`; use the Route annotation `haproxy.router.openshift.io/set-forwarded-headers: replace` so a client cannot prepend a fake address.

### 0.1 Existing code in `src/Unseen.Web/` (read 2026-10-25, not modified)

It is the running host, not dead code: the Dockerfile builds it and compose serves it on :8080. It serves the Vite build and the captured pages (`/pages/...`, `/original/...`), plus `GET /api/health`, `/api/projects`, `/api/world`, `POST /api/contact`, and 501 placeholders for `auth`, `cms`, `analytics`, `newsletter`, `search`.
The new backend is built in this project from the base up, but it must keep serving the front end and these endpoints unchanged until replaced.

Gaps relevant to the design:
- One 232-line `Program.cs`; raw Npgsql, no EF Core, no migrations. Tables are created by ad hoc DDL at startup (`Database.InitAsync`), including a `drop table` for a legacy shape.
- No authentication or authorization anywhere. `/api/contact` has no length limits, email validation, rate limit, or spam protection, and stores whatever it receives.
- DB credentials are `unseen/unseen` in `compose.yaml` and as a code default in `Program.cs`.
- `Page()` rewrites the captured origin using the request's `Host` header, so the host must be validated (allowed hosts) once behind Cloudflare.
- No security headers, no HTTPS handling, no structured logging, no tests for the backend.

Decided (owner): data access is EF Core with migrations. The startup DDL in `Database.InitAsync` gets replaced by an initial migration that reproduces the existing `projects`, `world_items` and `contact_messages` tables.

## 1. Authentication

### 1.1 Password storage
- Argon2id, PHC string in one column: `$argon2id$v=19$m=19456,t=2,p=1$<salt>$<hash>` **[default: OWASP baseline; tune to ~100-300 ms on prod hardware]**.
- 16-byte random salt per user. Verify with constant-time compare.
- Rehash transparently on login if stored parameters are weaker than current.
- Password rules: length 12-128, NFKC-normalised, rejected if in the Have I Been Pwned range API (k-anonymity, first 5 SHA-1 chars). No composition rules, no forced rotation.
- Unknown email on login still runs a dummy Argon2 verify (timing parity).
- Pepper (HMAC with an out-of-DB secret) is a possible later hardening, not in v1.
- Passwords are never logged, including by body logging.

### 1.2 Registration and email verification
`POST /api/v1/auth/register { email, password, displayName }`

Order: body cap (4 KB) and IP rate limit, Turnstile check, normalise email (trim, lowercase), validate, hash password (in both branches), insert user (`pending`), insert `email_tokens` row and `outbox` row in one transaction, return `202` with a generic message whether or not the email already existed. If it already existed, the outbox mail tells the owner someone tried to register.

`POST /api/v1/auth/verify-email { token }` (POST, not GET, so mail scanners cannot consume the token): hash token, look up, check purpose / unused / unexpired, then in one transaction mark it used and set `users.email_verified_at`, status `active`. Any failure returns one generic error.

`POST /api/v1/auth/resend-verification { email }`: always `202`, limited to 3/hour per email and per IP, invalidates earlier unused tokens.

Tokens: 32 bytes from `RandomNumberGenerator`, base64url; only `SHA-256(token)` stored; verify-email expiry 24 h; single use; bound to a `purpose`.

User status: `pending` -> `active` -> `disabled`. Login refuses non-`active` with the generic credentials error.

Email is sent only by a background worker reading the `outbox` table (transactional outbox, retries), never in the request thread.

### 1.3 Login and sessions
`POST /api/v1/auth/login { email, password }`: rate limit, lookup (dummy hash if missing), verify, refuse non-`active`, create session + refresh token, return access token in JSON and set refresh cookie.

Access token **[default]**: JWT, ES256, header carries `kid`, lifetime 15 min, claims `iss, aud, sub, sid, role, iat, nbf, exp, jti`. Payload is readable, so no secrets or PII in it.
Validation on every request: pin allowed alg in config (never trust the header `alg`), verify signature by `kid`, check `exp/nbf/iss/aud` with at most 30 s skew, then read claims. Use `JwtBearer` + `TokenValidationParameters`. Rotate keys by publishing two public keys for an overlap period.

Browser storage: access token in JS memory only (restored silently through the refresh cookie after reload); refresh token in an `HttpOnly; Secure; SameSite=Strict` cookie named `__Host-rt` **[default]** (host-only, `Path=/`, no `Domain`, so moving off the temporary domain needs no cookie changes; the server restricts the token to the auth endpoints).

CSRF: SameSite=Strict plus a required custom header (`X-Requested-With`) on cookie-authenticated endpoints.

Staleness: role in the token can be up to 15 min old. Admin routes additionally check the session is not revoked (short-lived revoked-`sid` cache) **[default]**.

### 1.4 Refresh rotation and reuse detection
`POST /api/v1/auth/refresh`: in one transaction, `SELECT ... FOR UPDATE` the token row by hash.
- not found: 401
- unused: mark `used_at`, insert successor, set new cookie, return new access token
- already used: reuse. Revoke the whole session, write an audit event, 401.

Grace window **[default: 10 s]**: a token used less than 10 s ago whose successor is still unused is treated as a legitimate double refresh (two tabs / lost response), not theft. Frontend serialises refreshes via one in-flight promise and a `BroadcastChannel`.

Lifetimes **[default]**: idle timeout 7 days (`last_used_at`), absolute timeout 30 days (`sessions.expires_at`). Both enforced server-side. Cleanup job deletes expired/revoked rows after 30 days.

Session management endpoints: `GET /api/v1/auth/sessions`, `DELETE /api/v1/auth/sessions/{id}` (filtered by token's `user_id`), `POST /api/v1/auth/logout-all`.

### 1.5 Password reset
`POST /api/v1/auth/forgot-password { email }`: Turnstile, limit 3/hour per IP and per email, always `202`, invalidate older reset tokens, enqueue mail via outbox.

Token: same format as above, `purpose = 'reset_password'`, expiry 30 min **[default]**, delivered as `https://<PublicBaseUrl>/reset-password#token=<raw>` (fragment never reaches servers or logs; frontend strips it with `history.replaceState`).

`POST /api/v1/auth/reset-password { token, newPassword }`, one transaction: lock and validate token, validate password, store new hash, mark token used, **revoke all sessions and refresh tokens**, invalidate other reset tokens, audit event, enqueue "password changed" mail (also sent to the old address on email change). No auto-login after reset. May set `email_verified_at` if null.

Change password (logged in): requires current password, revokes all other sessions.

### 1.6 Rate limiting and lockout
- Coarse request limits keyed by IP via `Microsoft.AspNetCore.RateLimiting` (in-process) plus Cloudflare rules **[default]**. In-process counters are per pod, so multi-replica limits are multiplied; revisit with Redis if needed.
- Failed-login throttling in Postgres (`login_attempts`), keyed by (email, IP) pair and, at a higher threshold, by email alone and by IP alone. Example: >5 failures per email per 15 min -> progressive delay; >20 per IP per 15 min -> block.
- No hard account lockout (would let an attacker lock out any user). Use progressive delay and Turnstile challenge after a few failures. Email the user after a burst.
- `429` with `Retry-After`; the message is identical for wrong password / unknown user / throttled.
- `login_attempts` retained 30 days.

### 1.7 Data model (authentication)
```
users(id uuid pk, email citext unique not null, password_hash text not null,
      display_name text, role text not null default 'user',
      status text not null,            -- pending | active | disabled
      email_verified_at timestamptz null, created_at, updated_at)

email_tokens(id uuid pk, user_id fk on delete cascade,
             purpose text not null,    -- verify_email | reset_password
             token_hash bytea unique not null, expires_at timestamptz not null,
             used_at timestamptz null, created_at)       -- index (user_id, purpose)

sessions(id uuid pk, user_id fk, created_at, last_used_at,
         expires_at timestamptz not null, revoked_at timestamptz null,
         user_agent text, ip inet)

refresh_tokens(id uuid pk, session_id fk on delete cascade,
               token_hash bytea unique not null, issued_at, used_at null,
               replaced_by uuid null)

login_attempts(id bigserial pk, email citext null, ip inet not null,
               succeeded boolean not null, at timestamptz not null)
               -- indexes (email, at), (ip, at)

outbox(id uuid pk, kind text, payload jsonb, created_at, sent_at null,
       attempts int default 0, last_error text null)
```

### 1.8 Tests required (integration, real Postgres container)
Token reuse; expired token; wrong-purpose token; concurrent reset with one token (exactly one wins); concurrent refresh with one token; reset for a disabled account; register with an existing email returns the same response; unknown-email login timing parity; `alg:none` and alg-swap JWTs rejected; refresh reuse revokes the session.

### 1.9 SSO (Google, Microsoft, GitHub) and the registration page
Both sign-in methods coexist; `users.password_hash` is nullable (SSO-only accounts).

SSO is a backend-for-frontend code flow: `/api/v1/auth/external/{provider}/start` creates `state`, `nonce` and a PKCE verifier (short-lived signed cookie) and redirects; `/callback` validates them, exchanges the code with the client secret, validates the ID token (Google, Microsoft) or fetches the profile and verified emails (GitHub is OAuth 2.0 only), finds or creates the user, discards the provider tokens and issues our own session (1.3, 1.4). Scopes: `openid email profile`; GitHub `read:user user:email`. Packages: `Microsoft.AspNetCore.Authentication.Google`, `...MicrosoftAccount`, `AspNet.Security.OAuth.GitHub`.

Identity is `(provider, subject)`, never email:
```
external_identities(id uuid pk, user_id fk on delete cascade, provider text not null,
                    subject text not null, email citext null, email_verified boolean not null,
                    created_at, last_login_at, unique (provider, subject))
```
**[default]** A verified email matching an existing user is never auto-linked: the person signs in with their existing method and links the provider from their account page. A user cannot unlink their last sign-in method. Provider client IDs/secrets live in OpenShift Secrets; one redirect URI per provider is registered per environment.

Registration page: the form posts to `POST /api/v1/auth/register` (1.2) with a Turnstile token (`captchaToken`). The server verifies it before any other work (see captcha notes in the conversation/plan; implementation detail to be specified in section 3).
Extra tests: forged/replayed `state`, missing `nonce`, unconfigured provider, unverified email, provider outage.

## 2. Authorization

Every request answers three questions: authenticated (else 401), role/permission allows the endpoint (else 403), and the caller may touch this specific record (else 404, to avoid revealing existence; this is the IDOR check).

- **Default deny [default]:** a fallback policy requires an authenticated user on every endpoint. Public endpoints opt out explicitly (`/`, pages, `/api/health`, `/api/projects`, `/api/world`, `/api/contact`, register, login, SSO start/callback, forgot-password, verify-email).
- **Permissions, not role names, in code [default]:** `[Authorize(Policy = "projects.write")]`. Roles map to permission sets defined in code:

| Permission | user | editor | admin |
|---|---|---|---|
| own profile, own sessions | yes | yes | yes |
| `projects.write`, `world.write` | no | yes | yes |
| `messages.read` | no | yes | yes |
| `users.read` | no | no | yes |
| `users.manage` | no | no | yes |
| `audit.read` | no | no | yes |

  This table is unconfirmed: the owner has not yet said what a registered `user` can do beyond their own account.
- **Ownership:** per-record checks via resource-based authorization, and queries that carry the owner (`Where(x => x.Id == id && x.UserId == currentUserId)`) so a forgotten check cannot leak data.
- **Source of truth:** `users.role` in Postgres; the JWT claim is a cache of at most 15 min. Role change or disable revokes that user's sessions. Admin routes also check the session against the database. `role` is never accepted from client input.
- **First admin [default]:** CLI command run in the container (`create-admin <email>`), or promotion of an existing SSO/email user. No admin credentials in config.
- **Admin hardening:** step-up (re-enter password, or re-authenticate with the provider for SSO-only admins) for role changes, disable and delete; every admin action audited; cannot demote/disable self or the last admin; TOTP MFA for admins is a planned extension.
- **Tests:** an endpoint x role matrix (anonymous/user/editor/admin), IDOR tests (user A reads B's record -> 404), a mass-assignment test, and a test that fails if any endpoint is mapped without an explicit authorization decision.
## 3. API security

Assumes the unconfirmed role table in section 2 and the default registration fields (email, password, display name).

### 3.1 Middleware order (ASP.NET, order matters)
`ForwardedHeaders` (trust Cloudflare ranges only) -> `HostFiltering` (`AllowedHosts` = `PublicBaseUrl` host) -> `ExceptionHandler` (ProblemDetails) -> security headers -> `StaticFiles` -> `Routing` -> `RateLimiter` -> `CORS` (dev only) -> `Authentication` -> `Authorization` -> endpoints. HTTPS redirect/HSTS: Cloudflare redirects to HTTPS; the app emits HSTS and trusts `X-Forwarded-Proto` only from known proxies.

### 3.2 Request limits (Kestrel + per endpoint)
Global body limit 1 MB; `/auth/*` 4 KB; contact 16 KB (uploads get their own limit later). Header total size cap, `RequestHeadersTimeout` 10 s, `MinRequestBodyDataRate` (slow-body defence), keep-alive timeout, max concurrent connections. Outbound calls (captcha, providers, SMTP) have 3-5 s timeouts.

### 3.3 Input handling
- Every endpoint binds to a dedicated request DTO (never an entity): no `role`, `status`, `id`, `emailVerified` fields exist on inputs. Unknown JSON properties are rejected.
- Validation per DTO (length, format, allowed values); `Content-Type: application/json` enforced on write endpoints (415 otherwise).
- Lists are paginated with a hard max page size (e.g. 100).
- SQL: EF Core LINQ only; no string-built SQL; `FromSqlInterpolated` if raw SQL is unavoidable.
- Output is JSON only from `/api`. The captured HTML under `/pages` and `/original` is static content we ship, never built from user input.

### 3.4 CORS and CSRF
No CORS in production, by design: the frontend (`/`) and API (`/api`) share one origin, so the browser's same-origin policy already allows every call, and CORS would only loosen it (the classic mistake is allow-any-origin with credentials). CORS never constrains non-browser clients, so it is not a substitute for auth. Revisit only if a frontend is ever served from another origin; then use an exact origin allowlist, never `*` or a reflected `Origin`.
Development **[default]**: the Vite dev server proxies `/api` to the backend so dev is single-origin too and no CORS code exists. Fallback if a proxy is not wanted: a Development-only policy allowing exactly `http://localhost:5173` with credentials. Cookie-authenticated state-changing endpoints require `X-Requested-With`; cookies are `SameSite=Strict`.

### 3.5 Security headers (all responses)
`Strict-Transport-Security: max-age=31536000` (start with a short max-age such as 300 s on the new domain and raise it once HTTPS is verified; `includeSubDomains` only when every subdomain is HTTPS; no preload until deliberate), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` (`no-referrer` on token pages), `Permissions-Policy` (deny camera, mic, geolocation unless used), `Cross-Origin-Opener-Policy: same-origin`, `frame-ancestors 'none'`, `Cache-Control: no-store` on `/api/v1/auth/*`.
Content-Security-Policy: roll out as `Content-Security-Policy-Report-Only` first, because the three.js app uses WebAssembly, workers, blob URLs, local media and the Turnstile widget (`challenges.cloudflare.com`). The final policy is derived from the real violation reports, not guessed.

### 3.6 Rate limit policies (names are the unit of config)
`auth-register`, `auth-login`, `auth-reset`, `auth-refresh`, `contact`, `api-anon` (per IP), `api-user` (per user id). Partition key is the real client IP or the user id. Per-pod counters are a known limit (see 1.6).

### 3.7 Contact endpoint (existing, to be hardened)
Replace the current handler: DTO with max lengths (name 100, email 254, message 5000), email format check, captcha, rate limit, store, then notify via outbox. Reject, don't truncate, oversized input. Escape on output wherever messages are rendered in an admin view.

### 3.8 Errors
RFC 9457 `ProblemDetails` for every failure; no stack traces, exception text or SQL in responses; a `traceId` the user can quote. 4xx for caller errors, 5xx only for our faults.

### 3.9 Tests required
Oversized body -> 413; wrong content-type -> 415; unknown property -> 400; `role` in body ignored/rejected; forged `Host` -> 400; spoofed `X-Forwarded-For` from a non-proxy ignored; header presence test on every route class; rate limit returns 429 with `Retry-After`; SQL-injection strings stored literally.

## 4. Data layer

EF Core with the Npgsql provider (owner decision). All values below marked **[default]** are unconfirmed.

### 4.1 Tables
Existing: `projects`, `world_items`, `contact_messages`. New: `users`, `external_identities`, `email_tokens`, `sessions`, `refresh_tokens`, `login_attempts`, `outbox`, `audit_events`, `data_protection_keys` (ASP.NET Data Protection key ring, stored in the DB so all replicas share signing/encryption keys for state cookies; keys encrypted at rest with a key from secrets). Columns for the auth tables are in 1.7.

### 4.2 Modelling conventions **[default]**
- One `AppDbContext`; one `IEntityTypeConfiguration<T>` class per entity (no data annotations on entities).
- snake_case table/column names (matches the existing tables).
- Primary keys: `uuid`, generated in the app with `Guid.CreateVersion7()` (time-ordered, so inserts stay index-friendly). Existing `bigserial` keys on `contact_messages`/`login_attempts`/`projects.slug` keep their types.
- Time: `timestamptz`, `DateTimeOffset` in UTC; `created_at` default `now()`; `updated_at` set in `SaveChanges`.
- Email: `citext` (Postgres extension created in the first migration), unique index.
- Enums stored as text with a `CHECK` constraint (`status in ('pending','active','disabled')`, `role in (...)`, `purpose in (...)`).
- Optimistic concurrency on `users` and `sessions` via Postgres `xmin`.
- Foreign keys always declared; delete behaviour chosen per relation (cascade for tokens/sessions/identities of a user; restrict for audit).
- Indexes: only those a query needs (1.7 lists them), plus unique constraints for integrity.

### 4.3 Migrations
- Schema changes only through EF migrations, committed with the code. The startup DDL (`Database.InitAsync`) is removed.
- The initial migration reproduces the three existing tables. The existing dev database already has them, so baseline it once (insert the initial migration id into `__EFMigrationsHistory`) or recreate the dev volume; production is created fresh.
- Seeding projects/world data from `Data/*.json` moves to an idempotent seeder that runs only when the tables are empty.
- Production applies migrations with a separate step (an OpenShift Job or init container running a `dotnet ef migrations bundle`), not on app startup, so several replicas never race. Dev may auto-apply.
- Destructive changes use expand/contract (add, backfill, switch, drop in a later release).

### 4.4 Database roles and connection **[default]**
- `unseen_migrator`: owns the schema, used only by the migration step.
- `unseen_app`: `SELECT/INSERT/UPDATE/DELETE` on tables, `USAGE` on sequences, no DDL, not superuser. This is what the running app uses.
- Credentials come from OpenShift Secrets (the `unseen/unseen` defaults in `compose.yaml` and `Program.cs` are replaced; a missing connection string in production is a startup failure, not a fallback).
- Postgres is reachable only from the backend pods (NetworkPolicy); TLS to the DB if it runs outside the cluster.
- Pooling: one `NpgsqlDataSource`; `Maximum Pool Size` x replicas must stay below Postgres `max_connections`. Command timeout 15 s.

### 4.5 Transactions and race safety
- Token flows (verify, reset, refresh) use an atomic conditional update (`UPDATE ... SET used_at = now() WHERE token_hash = @h AND used_at IS NULL AND expires_at > now()` and check rows affected) or `SELECT ... FOR UPDATE` inside a transaction; never read-then-write without a lock.
- Related writes (user + email token + outbox row) commit in one transaction.
- Retry-on-failure uses the EF execution strategy and wraps whole transactions.

### 4.6 Retention and deletion **[default]**
Scheduled cleanup: expired/revoked sessions and tokens 30 days, `login_attempts` 30 days, sent `outbox` rows 14 days. Users can delete their own account (owner decision): `DELETE /api/v1/account` requires re-authentication (password, or a fresh provider login for SSO-only users) and sends a confirmation email to the address. It hard-deletes the `users` row; `external_identities`, `email_tokens`, `sessions` and `refresh_tokens` go with it by cascade. Rows without a foreign key are purged explicitly in the same transaction: `login_attempts` and unsent `outbox` rows matching the email. `audit_events` keep the opaque user id; they never contain an email or a full IP (section 6), so no audit row is updated or deleted when an account is removed. Contact messages are not tied to accounts and are unaffected. **[default]** deletion is immediate, with no grace period. Admins can delete accounts too (audited, step-up required), and cannot delete the last admin.

### 4.7 Tests
Run against a real Postgres container (Testcontainers), not an in-memory fake: migrations apply from empty, a model snapshot test fails when entities and migrations drift, constraints reject bad data, and the concurrent-token tests from 1.8 pass.

## 4a. Backups, restore and monitoring of the DB: see section 8.
## 5. Secrets and config

All values marked **[default]** are unconfirmed.

### 5.1 Secret vs plain config
Secrets (OpenShift `Secret`): DB connection strings (app and migrator separately), JWT ES256 private key, Data Protection key-encryption key, Turnstile secret key, OAuth client secrets (Google, Microsoft, GitHub), email-provider credentials, optional password pepper.
Plain config (ConfigMap or `appsettings.Production.json`): `PublicBaseUrl`, `AllowedHosts`, Cloudflare proxy ranges, token lifetimes, rate-limit numbers, JWT `kid` and public keys, OAuth client IDs, Turnstile site key. Public values are not secrets and may be in git.

### 5.2 Delivery **[default]**
Secrets are mounted as files (e.g. `/run/secrets/<name>`) and read with `AddKeyPerFile`, not injected as environment variables. Env vars leak through crash dumps, child processes and `/proc/<pid>/environ`; files with mode 0400 do not. OpenShift Secrets are only base64, so production needs etcd encryption at rest enabled and RBAC limiting who can read Secret objects. An external store (Vault or External Secrets Operator) is a possible later step.

### 5.3 Fail fast, no fallbacks
Settings bind to typed options classes with validation and `ValidateOnStart()`. In Production a missing or malformed secret stops startup with a clear message naming the setting (never its value). The current fallback connection string `Host=localhost;...unseen/unseen` in `Program.cs` is removed; defaults exist only in Development.

### 5.4 Environments
Separate secrets, databases, OAuth apps and Turnstile keys for dev, staging and prod. Prod secrets are not readable from dev namespaces. Dev uses `dotnet user-secrets` or a git-ignored `.env`; Turnstile's published test keys are used in automated tests. The `unseen/unseen` values in `compose.yaml` are dev-only and must never be reused in production.

### 5.5 Keys and rotation
- JWT: generate the ES256 key pair offline; private key in a Secret, `kid` in config. Rotate by publishing the new public key alongside the old, signing with the new, and retiring the old key after the maximum access-token lifetime (15 min) has passed.
- OAuth client secrets: all three providers allow overlapping secrets, so add the new, deploy, delete the old.
- DB password: create a new role password, update the Secret, rolling restart, then revoke the old.
- Data Protection key ring: new keys are added automatically; the key-encryption key is rotated with a re-wrap.
- Rotation of everything is a written runbook and is exercised at least once before launch.

### 5.6 Never leak a secret
No secrets in git, container image layers or build args (image history shows them), logs, error responses, `/api/health` output, or exception messages. Log connection details without credentials. Options classes redact secret properties in `ToString`. The Developer Exception Page is disabled outside Development. CI runs a secret scanner (gitleaks) over each PR; a pre-commit hook is optional.

### 5.7 Container hygiene
Non-root user, read-only root filesystem with writable temp and upload paths only, all capabilities dropped, no shell tools beyond what the runtime needs. OpenShift's restricted SCC assigns an arbitrary UID, so file permissions must work for any UID in the root group.

### 5.8 If a secret leaks
Rotate first, investigate second: revoke the secret at its provider, deploy the replacement, force-revoke all sessions if the JWT key or DB credentials were exposed, then review audit logs and git history.

### 5.9 Tests
Startup fails for each missing required setting; startup succeeds in Development with defaults; a log-capture test asserts secret values never appear; the secret scanner is part of CI.
## 6. Audit and logging

Values marked **[default]** are unconfirmed. Cluster-level log shipping, dashboards and alert routing are infrastructure items, listed in 6.9.

### 6.1 Four separate streams
| Stream | Purpose | Where | Retention **[default]** | Who reads |
|---|---|---|---|---|
| Application logs | debugging and operations | JSON to stdout | 14 days | operators |
| Request log | one line per request | JSON to stdout | 14 days | operators |
| Audit events | durable record of security-relevant actions | Postgres `audit_events` | 12 months online, then archived to object storage | admins (`audit.read`), users (their own) |
| Edge/infra logs | Cloudflare, Kubernetes, node | outside the app | per platform | operators |

### 6.2 Application and request logs
- Built-in `Microsoft.Extensions.Logging` with the JSON console formatter and `LoggerMessage` source generators (typed, structured, fast); no logging library dependency **[default]**. Logs carry W3C `TraceId`/`SpanId`, so a later OpenTelemetry exporter needs no code changes.
- ASP.NET's default hosting log prints the full request URL including the query string. Set `Microsoft.AspNetCore.Hosting.Diagnostics` to Warning and write our own request log: method, **route template** (never the raw path or query), status, duration, bytes, trace id, user id, session id, hashed client IP. This keeps SSO `?code=&state=` and any future query secrets out of logs.
- Levels: Information for request log and state changes, Warning for rejected input and throttling, Error for faults, Critical for startup/secret failures. Debug is off in Production.
- Never logged: passwords, tokens (access, refresh, reset, verification), cookies, `Authorization`, request/response bodies, secrets, connection strings, full emails. Log user ids; when an email is needed for correlation use a keyed hash (HMAC with a secret from Key Vault). HTTP logging middleware stays off.
- Enforcement, not discipline: options classes redact secret properties; a log-capture test registers and logs in with known passwords/tokens and fails if any appears; optional use of .NET data-classification redaction for typed log properties (to verify).
- Log injection: values are structured fields, and the JSON formatter escapes control characters; free text from users is length-capped before logging.
- Exceptions: logged once with trace id; responses carry only the `ProblemDetails` `traceId` (section 3.8).
- All timestamps UTC.

### 6.3 Audit events
```
audit_events(
  id uuid pk (v7), occurred_at timestamptz not null,
  actor_type text not null,        -- user | system | anonymous
  actor_user_id uuid null,         -- opaque, no foreign key
  actor_role text null, session_id uuid null,
  event_type text not null, outcome text not null,   -- success | failure | denied
  target_type text null, target_id text null,
  client_ip_trunc inet null,       -- IPv4 /24, IPv6 /48 only
  user_agent_family text null,     -- parsed family, not the raw string
  trace_id text not null,
  details jsonb not null           -- typed allow-listed fields per event type
)
indexes: (occurred_at), (actor_user_id, occurred_at), (event_type, occurred_at)
```
- **Pseudonymised at write time** **[default]**: no email, no full IP, no raw user agent. This is what lets an account be hard-deleted (4.6) without touching audit rows.
- `details` is built from a typed C# record per event type (an allow-list), never from a free-form dictionary, so a secret cannot slip in by accident.
- **Append-only**: the app's database role has `INSERT` and `SELECT` on `audit_events` only, and a trigger rejects `UPDATE`/`DELETE`. Retention/archival runs under a separate role. A nightly job writes a SHA-256 digest of the previous day's rows into the backup storage so tampering is detectable. A per-row hash chain is a possible later hardening.
- **Write path**: for state-changing and privileged actions the audit row is written in the same transaction as the change, so there is no action without a record and a failed audit write fails the action (fail closed). For high-volume, non-state-changing events (`login_failed`, `access_denied`, throttling) a bounded in-memory queue and background writer are used (best effort); drops are counted in a metric.

### 6.4 Event catalogue (v1)
- Authentication: `register_requested`, `email_verified`, `login_succeeded`, `login_failed`, `login_throttled`, `logout`, `sso_login`, `sso_linked`, `sso_unlinked`, `session_revoked`, `refresh_reuse_detected` (high severity), `password_changed`, `password_reset_requested`, `password_reset_completed`, `account_deleted`.
- Authorization/admin: `access_denied` (sensitive endpoints, sampled), `role_changed`, `user_disabled`, `user_enabled`, `user_deleted_by_admin`, `admin_created` (CLI), `audit_viewed`.
- Content: `project_created|updated|deleted`, `world_item_updated`, `contact_message_read|deleted`.
- System: `migration_applied`, `secret_rotation_recorded` (manual marker).

### 6.5 Reading audit data
- `GET /api/v1/admin/audit` (permission `audit.read`): filters by event type, actor and time range; keyset pagination, max 100 per page; no free-text search; rate limited; reading it writes `audit_viewed`.
- `GET /api/v1/account/security-events` **[default]**: the caller's last 50 login, session and password events, so users can spot misuse. Always filtered by the token's `sub`.

### 6.6 Alerts from audit and logs
v1 sends an email to the admins (through the outbox) for: `refresh_reuse_detected`, a new admin role granted, an account deleted by an admin, and a burst of `login_failed`/`login_throttled` above a threshold. Everything else is visible in the admin audit view and logs. A metrics/alerting stack is an infrastructure item (6.9).

### 6.7 Metrics (counters only, v1)
Via `System.Diagnostics.Metrics`: login failures, throttles/429s, refresh reuse, outbox backlog and age, audit queue drops, request duration histogram. The metrics endpoint is internal only (not routed through the tunnel; allowed by network policy to the monitoring namespace).

### 6.8 Tests
- Every audited endpoint test asserts the expected `audit_events` row (type, outcome, actor, trace id) and that `details` has only allowed fields.
- The app role cannot `UPDATE` or `DELETE` audit rows; the trigger blocks it.
- Log-capture tests: no passwords, tokens, cookies, emails or query strings appear in any log line.
- The request log uses route templates; the SSO callback does not log `code`/`state`.
- `traceId` in a `ProblemDetails` response equals the one in the audit row and the logs.
- Audit-queue overflow drops events and increments the counter without blocking requests; a failing audit write rolls back a privileged action.

### 6.9 Pending infrastructure items (add to the infrastructure design after the backend sections)
- Shipping pod logs off the node to durable storage (node-local logs are lost if the single VM is rebuilt). Proposed destination **[default]**: an Azure Log Analytics workspace on the Analytics plan with 30 days of retention (the first 31 days are included in the ingestion price, so a shorter period saves nothing), a hard **daily cap** (owner decision: ingestion stops for the rest of the day once reached, so nothing essential may depend on the workspace; the audit trail is in Postgres) set in Terraform, an alert at 80% of the cap, and a budget alert; every Azure-side logging resource (workspace, tables, DCRs, diagnostic settings, role assignments) is defined in Terraform (owner decision); the audit trail stays in Postgres and is not shipped. Cost is driven by ingestion volume, not stored size, so volume is controlled at the source: ship only the app's request log, Warning and above from platform namespaces, and drop health-probe lines. The Azure HTTP Data Collector API was retired on 2026-09-14, so the shipper must use the Logs Ingestion API (data collection rule + endpoint, Entra auth); the exact shipper (Azure Monitor Agent custom-text-log collection vs Fluent Bit or an OpenTelemetry collector with a Logs Ingestion output) is to be verified before building. Apps keep emitting plain JSON to stdout so the destination can change later (for example to Loki on the Backstage node).
- Archival of old audit rows to object storage, and the nightly digest export.
- Metrics scraping, dashboards and alert routing sized for the 8 GB node.
- Time synchronisation on the node (NTP) for trustworthy timestamps.
- Azure-side log collection, all in Terraform: Azure resource logs (Key Vault audit events, backup storage, the activity log) go to the workspace through **diagnostic settings** (resource logs are still collected this way, not by a DCR); a **workspace transformation DCR** filters and trims that data to control cost; VM OS logs (syslog, auth) use Azure Monitor Agent + a DCR + an association; Azure Policy in the `azure-platform-baseline` initiative can require the diagnostic settings (built-in policy names to confirm). The activity log table is excluded from ingestion charges (Microsoft cost docs). Workspace, DCR and any endpoint share one region (Central India).
- App log path, decision pending: (a) stdout JSON picked up by a shipper (default), or (b) the app writes directly through the Logs Ingestion API behind an `ILogSink` interface. Option (b) needs a custom `_CL` table, a DCR (`kind: Direct`, which provides its own ingestion endpoint so no DCE is needed), the `Monitoring Metrics Publisher` role on the DCR, and a bounded batching queue in the app so Azure outages never block requests.
## 7. Error handling

Values marked **[default]** are unconfirmed. Section 3.8 set the rule (ProblemDetails, no internals); this section is the full contract.

### 7.1 One error shape
Every failure from `/api` is `application/problem+json` (RFC 9457): `type`, `title`, `status`, a safe `detail`, plus two extensions: `code` (stable, machine-readable, e.g. `auth.invalid_credentials`) and `traceId` (same value as in logs and audit rows). Validation failures add `errors: { "<field>": ["<code>", ...] }`. The wording shown to users is the frontend's job (it maps codes to text), so messages can change without breaking clients **[default]**.

### 7.2 Status codes
| Status | Use |
|---|---|
| 400 | malformed request or validation failure (422 is not used, to keep one rule) **[default]** |
| 401 | missing/invalid/expired token; sends `WWW-Authenticate: Bearer` |
| 403 | authenticated but not permitted |
| 404 | unknown route or record, and records the caller must not know exist |
| 405 / 415 / 413 | wrong method / wrong content type / body too large |
| 409 | concurrency conflict (`xmin` mismatch) or a conflict that is safe to reveal |
| 429 | throttled; always with `Retry-After` |
| 500 | unexpected fault; generic body |
| 503 | a dependency is down (database, captcha provider); with `Retry-After` |

### 7.3 Implementation (.NET)
- `AddProblemDetails()`, `UseExceptionHandler()` and `UseStatusCodePages()`, so errors the framework produces itself (routing 404, 405, 415, bad JSON) also come back as ProblemDetails with `code` and `traceId`.
- A chain of `IExceptionHandler` implementations maps: validation errors -> 400; `DbUpdateConcurrencyException` -> 409; our `AppException(code, status)` -> its status; transient `NpgsqlException`/timeouts -> 503; request cancellation (client disconnected) -> no response and no error log; anything else -> 500.
- 5xx responses never include `detail` from the exception in Production; stack traces go to logs only. Developer Exception Page is Development-only.
- Unknown `/api/*` routes return JSON 404, never the SPA shell; the existing `futureServices` 501 placeholders in `Program.cs` are replaced by real endpoints or removed.
- Error responses carry the same security headers and `Cache-Control: no-store` as any other response (the header middleware runs before the exception handler).

### 7.4 Rules that keep errors from leaking
- Auth endpoints return the same `code`, status and shape for "no such user", "wrong password", "locked", "unverified" (sections 1.3 and 1.6); registration reports only field-format problems, never "email taken".
- Validation errors never echo the rejected value, which could reflect a secret or injected markup.
- SSO provider failures redirect the browser to a frontend error page with a generic code (e.g. `?error=sso_failed`); the provider's `error_description` is logged, never shown.
- Captcha provider unreachable -> 503 `captcha.unavailable` (fail closed, retryable). Email failures are never user-visible (outbox).

### 7.5 Client contract
401 -> one silent refresh attempt, then the login page. 429 -> back off using `Retry-After`. 5xx -> a generic message with the `traceId` the user can quote. Non-idempotent POSTs are not auto-retried; idempotency keys are out of scope for v1 **[default]**.

### 7.6 Logging errors
4xx at Information/Warning without stack; 5xx at Error with stack and trace id; repeated identical errors are sampled; the 5xx rate is an alert candidate (6.9). Denials on sensitive endpoints also write an audit event (6.4).

### 7.7 Documentation
The error-code catalogue lives in the repo (`docs/api/error-codes.md`) and in the OpenAPI document (section 9); a test fails if a code used in the app is missing from it.

### 7.8 Tests
Each status path returns ProblemDetails with `code` and `traceId`; an unhandled exception returns a generic 500 without the message; unknown `/api` route -> JSON 404; wrong method -> 405; wrong content type -> 415; oversized body -> 413; validation returns codes and no echoed values; auth-enumeration parity (same shape and similar timing); DB down -> 503 with `Retry-After`; cancelled requests are not logged as errors; Production omits `detail` on 5xx while Development may include it.
## 8. Health and backups

Values marked **[default]** are unconfirmed. Backup mechanics (CloudNativePG, Blob storage, schedules) are in `2026-10-27-infrastructure-design.md` section 10; this section is what the backend requires of them.

### 8.1 Three probes with three meanings
| Endpoint | Question it answers | Checks | If it fails |
|---|---|---|---|
| `/api/health/live` | is the process healthy? | nothing external | Kubernetes restarts the pod |
| `/api/health/ready` | can it serve traffic now? | database reachable (`select 1`, 2 s timeout), expected migration applied, configuration loaded | pod is taken out of the Service; the tunnel stops routing to it |
| `/api/health/startup` | has it finished starting? | same as ready, longer allowance | restart only after the startup budget is spent |

- Liveness must **not** check the database: a database outage would otherwise restart every pod in a loop while the real fault is elsewhere.
- The existing `/api/health` (used by compose and the e2e suite) is kept as an alias of `/ready`. The startup wait loop in `Database.InitAsync` (30 tries) is replaced by the startup probe.
- Built with ASP.NET health checks, tagged `live`/`ready`, mapped with predicates and a minimal response writer.
- Exposure **[default]**: the public response is only `{"status":"ok"}` with 200 or 503; no versions, hostnames, dependency names or timings. Probe paths are called by the kubelet directly and are not routed through the Cloudflare Tunnel; at most `/api/health` is exposed for an external uptime monitor. Detailed diagnostics, if ever needed, are an admin-only endpoint.

### 8.2 Graceful shutdown
On SIGTERM: readiness starts failing first, a short pre-stop delay lets the tunnel/Service stop sending traffic, in-flight requests finish (`HostOptions.ShutdownTimeout`), the outbox worker stops claiming new rows, queued audit events are flushed, then the process exits. `terminationGracePeriodSeconds` is larger than the shutdown timeout.

### 8.3 Background work health
The outbox worker and cleanup jobs expose metrics (age of the oldest unsent outbox row, last successful run time of each job). A growing outbox age or a missed cleanup raises an alert (6.6, 6.7). They are not part of the liveness check.

### 8.4 What must be backed up
| Item | How | Notes |
|---|---|---|
| Postgres (users, hashes, token hashes, audit, content, key ring) | continuous WAL archiving + daily base backup to private Blob storage, 14-day retention, point-in-time restore | the backup contains password hashes and personal data, so it is as sensitive as the database |
| Uploaded media | **not yet designed** (see 8.9) | |
| Secrets and keys | Key Vault with soft delete and purge protection; values re-enterable from the runbook | the Data Protection key ring in Postgres is encrypted with a key held in Key Vault, so a restored database also needs that key |
| Infrastructure and cluster config | git (infra repo) and versioned Terraform state | rebuildable, not backed up as data |

Targets **[default]**: RPO about 5 minutes, RTO 1-2 hours, single region.
Backup storage controls: private (no public access), encryption at rest, soft delete and versioning, separate identities for writing backups and for restoring, no backup credentials in the app, geo-redundant replication to the paired region **[default]** (pairing and price to confirm).

### 8.5 Restore is the real requirement
- A backup that has never been restored is not a backup. Before launch: restore the latest backup into a scratch namespace, run the backend smoke tests against it, and record the time taken. Repeat quarterly and after any major change; a full drill (rebuild the VM from Terraform, let Argo CD sync, restore the database) is done once before launch.
- Point-in-time restore is documented for a bad migration or an accidental deletion.
- A pre-migration backup is taken before every production migration job **[default]**, and migrations follow expand/contract so rolling back the app rarely needs a restore.
- Restore verification checks: expected migration version, row counts in key tables, newest `created_at`, and the application's own health and smoke tests.
- Alerts: last successful base backup older than 26 hours, WAL archiving lagging, backup job failures.

### 8.6 Deleted accounts and restores
A restore brings back users who were deleted since the backup. So `account_deleted` user ids are exported each night, with the audit digest, to storage that is outside the database backup; the restore runbook replays them. Deleted personal data can persist in backups for up to the 14-day retention period, which the privacy policy states.

### 8.7 Failure scenarios
| Scenario | Expected behaviour |
|---|---|
| Pod crash | restarted by Kubernetes; no data loss |
| Node reboot | pods and storage come back; brief downtime |
| VM lost | rebuild with Terraform, Argo CD syncs, restore from Blob (RTO target) |
| Disk corruption / bad migration / accidental delete | point-in-time restore to just before the event |
| Database down | readiness fails, API returns 503, no restart loop |
| Backup storage credentials leaked | rotate, review storage logs; soft delete protects existing backups |
| Region outage | accepted risk; restore from geo-replicated backups into a new environment |

### 8.8 Tests
Readiness goes 503 when Postgres is stopped while liveness stays 200; probes expose nothing beyond status; an in-flight request completes during shutdown; the outbox stops claiming at shutdown; a scheduled check fails the build/alerts if the newest backup is stale; the restore drill is scripted and its result recorded.

### 8.9 Open item: uploaded media
`media/uploads` is served by the current host (see the repo's CLAUDE.md). If editors will upload images in production, uploads need persistent storage that is attached, backed up and size/type-limited; if all media is baked into the image, nothing is needed. This decision is pending.
## 9. API contract (not yet planned)
## 10. Backend tests (not yet planned)
