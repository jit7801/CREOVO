# System architecture

A modular monolith separates presentation, authorization and domain commands while keeping one deployable application. Modules: identity/profiles, catalog and portfolio, projects and proposals, contracting and milestones, messaging and media, payment/ledger, notifications and admin. Each owns its validation and state transitions. Database transactions commit domain changes and an outbox event together; an independently scheduled worker leases and retries notifications, media processing and reconciliation. Workers are idempotent, have bounded retries and dead-letter alerts; provider calls use durable operation keys and reconciliation. Avoid distributed transactions; use stateful compensating actions and explicit pending states.

```mermaid
flowchart LR
  C[Client] --> WEB[Next.js web and server commands]
  S[Creative professional] --> WEB
  A[Admin] --> WEB
  WEB --> AUTH[Supabase Auth]
  WEB --> DB[(PostgreSQL: transactions and RLS)]
  WEB --> STORE[Private object storage]
  WEB --> RT[Authorized realtime events]
  WEB --> PAY[Payment provider API and checkout]
  PAY -->|signed events| WH[Webhook intake]
  WH --> DB
  DB --> OUT[Transactional outbox]
  OUT --> WORK[Durable scheduled worker]
  WORK --> EMAIL[Transactional email]
  WORK --> MEDIA[Scanning and media processing]
  WORK --> PAY
  WEB --> OBS[Logs and monitoring]
  WORK --> OBS
```

Public pages read published-safe projections only. Authenticated commands authenticate, validate, authorize actor/resource/transition and execute atomically. RLS denies cross-user access even for direct database access; privileged server credentials bypass RLS and therefore must enforce equivalent authorization, be server-only and audited. Private file URLs are issued only after parent-resource authorization, with short expiry; revocation cannot invalidate an already-issued URL until expiry. Conversations and realtime subscriptions are scoped to participants; reconnect fetches missing messages from the database. Attachments are scanned before access.

Payment webhook intake verifies raw bytes, durably deduplicates before acknowledgement and schedules processing. The provider is the authority for captured, refunded and settled states, while internal ledger postings and scheduled reconciliation explain the financial position. Missing or contradictory events create exceptions, never speculative success. Contract and milestone transitions, fee snapshots and outbox writes share DB transactions; external transfers are separately tracked. Provider approval and legal review gate the proposed flow.

## Proposed structure

```text
src/
  app/ (public)/ (auth)/ (client)/ (seller)/ (admin)/ api/
  components/ ui/ layout/ marketplace/
  features/ identity/ profiles/ portfolios/ projects/ proposals/
    contracts/ milestones/ messages/ media/ payments/ reviews/ admin/
  lib/ auth/ db/ validation/ storage/ payments/ observability/
  styles/
  workers/ outbox/ media/ reconciliation/
supabase/ migrations/ policies/ seed/
public/                         # licensed static assets
tests/ unit/ integration/ e2e/ security/
docs/ runbooks/
```

Folder names are a plan, not evidence of implementation. Existing `src/app`, `src/styles` and `src/components/ui` are foundation only. Domain-specific server code must not be imported into browser bundles. Configure separate dev, staging and production environments and use managed secrets, TLS and least privilege.
