# Technology stack

## Current state and recommendation

The existing workspace already contains Next.js App Router, React, TypeScript, Tailwind/PostCSS, ESLint and a Phase 1 preview with npm lockfile. Keep and evaluate this foundation; it has no marketplace backend. Do not install or alter application code during this planning task. Review installed Next.js documentation in `node_modules/next/dist/docs/` before future code, as required by AGENTS.md. Lock versions and review dependency/security support before release.

Use a modular monolith: Next.js server-rendered public pages and server-side domain commands, PostgreSQL with Supabase Auth/Storage/Realtime, Vercel deployment candidate, an independently scheduled durable worker, and a provider adapter for Indian payments. React and TypeScript provide shared contracts and accessible responsive UI; Tailwind and owned accessible primitives support a consistent design. PostgreSQL transactions, RLS and relational constraints fit projects, proposals, milestone ownership and ledgers. Supabase reduces initial operations; evaluate region, residency, backup/PITR tier, egress and vendor terms before selecting production settings. Avoid premature microservices and separate search infrastructure; PostgreSQL full-text and indexed filters suffice initially.

| Concern | Candidate | Reason and constraints |
|---|---|---|
| Auth | Supabase Auth | Verified sessions, roles in database, MFA for admin; server reauthorizes every action. |
| Storage/media | Supabase private Storage plus CDN derivatives | Signed, time-limited access after authorization; quarantine and scan. Use managed transcoding only when necessary; validate large video and egress cost. |
| Realtime | Supabase Realtime | Notify authorized participants; database is truth, reconnect fetches missed messages. |
| Payment | Razorpay Orders/Checkout and evaluate Route | INR and linked-account capability; provider and legal approval for exact milestone flow is a launch gate. |
| Email | Transactional provider such as Resend | Outbox-driven notifications, delivery retries and domain setup; verify India deliverability and terms. |
| Hosting | Vercel + managed Postgres, separate scheduled worker | Simple deploys; verify region, long-running processing, costs and data residency. No durable work in an ephemeral request. |
| Monitoring | Structured logs, Sentry-style error reporting and uptime/queue alerts | PII minimization, runbooks and owner; choose provider at provisioning. |

See SYSTEM_ARCHITECTURE for boundaries and DATABASE_DESIGN for schemas. No environment secrets in the repo. Provision dev/staging/production separately; use server-only credentials and secret rotation.

## Setup after approval

First restore Git tooling and inspect status/history, then install supported Node LTS (22+ subject to actual Next requirements), run `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build`, and `npm run dev` in the existing root. Do not run a scaffold generator over existing files. The temporary Node runtime used previously was outside the repository. Check the current lockfile, security advisories and provider docs at implementation time.
