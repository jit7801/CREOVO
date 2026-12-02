# Database design

PostgreSQL, UUID primary keys and UTC `timestamptz`. All money is integer minor units with ISO currency (`INR` at launch); do not assume every future currency uses two decimal places. Foreign keys default to restrict for contract/financial evidence. Include `created_at`, `updated_at`, and status constraints where relevant. Use SQL migrations, RLS, transactions and immutable audit records. Table descriptions are logical; implementation must name all FKs and test policies with real JWTs.

| Entity | Relationships and important fields | Constraints and indexes |
|---|---|---|
| users, user_roles | users reference auth identity; roles attach client/seller capability | unique(user_id, role); admin privileges separate |
| client_profiles, seller_profiles | each user owns at most one of each; seller slug, availability, verification | unique user_id, unique seller slug; index verification/availability |
| categories, skills, seller_categories, seller_skills | category hierarchy and many-to-many joins | unique slug; composite join PKs, reverse FK indexes; prevent hierarchy cycles |
| portfolio_projects, portfolio_media | seller → projects → media/storage object | unique(seller_id, slug), unique(project_id, sort_order), publication/status index |
| project_listings | client_id → users, category_id, title, public summary, private brief, visibility, budget_min/max, deadline, status, version | positive budget range and deadline checks; index(owner_id,status), (visibility,status,category_id,created_at); GIN full-text index on public text only |
| project_skills | project_id, skill_id | composite PK and reverse index |
| project_invitations, project_access_grants | project_id, seller_id, granted_by, status/revoked_at | unique active grant/invitation per project/seller; grantor must own project |
| storage_objects, project_attachments | owner, private bucket/key, MIME, bytes, scan state; attachment → project and object | unique(bucket,key); size/type checks; owner and parent permission verified; FK indexes |
| proposals | project_id, seller_id, current_version_id, status, submitted_at | partial unique active(project_id,seller_id); index(project_id,status), (seller_id,status); no self-proposal, project must be open |
| proposal_versions, proposal_milestones | proposal version holds immutable scope/price/timeline; proposed milestone has sequence, amount and terms | unique(proposal_id,version), unique(version_id,position); price positive; sum of proposed milestones checked transactionally |
| shortlists | project_id, proposal_id, client_id, created_at | unique(project_id,proposal_id); owner and same-project validated |
| contracts, contract_versions, contract_acceptances | project_id, selected proposal/version, parties, status; immutable terms/fee/IP snapshots and signed acceptances | partial unique active contract per project; unique(version_id,actor_id); both parties accept exact same version; indexes parties/status |
| orders | contract_id, client_id, seller_id, currency, amount and fee snapshots | unique(contract_id) for MVP; parties match contract, positive amounts; restrict deletes |
| project_milestones | contract_id, order_id, position, scope, amount, due, revision_limit, status | unique(contract_id,position); total equals accepted contract via deferred transaction validation; index(contract_id,status) |
| milestone_deliveries, revision_requests | delivery → milestone and seller; revision → delivery and client | unique(milestone_id,version); one active revision per delivery; enforce revision allowance under row lock |
| conversations, conversation_participants | conversation references exactly one project/proposal/contract context; participants reference users | unique context where appropriate; participant membership follows context, composite PK; no arbitrary self-join |
| messages, message_attachments | messages reference conversation, sender and client idempotency key; attachment references storage object | unique(sender_id,client_message_id), index(conversation_id,created_at,id); sender must be participant |
| payment_attempts, payment_events, refunds | attempt → milestone, provider order/payment IDs, amount/status; events keyed by provider ID; refunds → attempt | unique provider IDs and event ID per provider/account/environment; nonnegative values; sum refunds ≤ captured under lock |
| payout_accounts, payouts | seller's provider reference/KYC status; payout → milestone/account and provider transfer | unique provider transfer/idempotency key, eligibility checked under lock; do not store raw bank credentials |
| ledger_transactions, ledger_entries | entries reference transaction, order/milestone, account and direction | balanced transaction totals per currency enforced at posting; append corrections, never overwrite; index milestone and provider references |
| reviews | contract_id, client_id, seller_id, rating, body | unique(contract_id), rating 1–5; verify completed and parties under transaction |
| notifications, disputes | user notifications; dispute → contract/milestone, opener, reason and resolution | index(user_id,created_at); one open dispute per relevant scope via partial index |
| admin_roles, admin_assignments, admin_audit_log | explicit permission assignments; actor/action/target/reason | composite uniqueness; append-only audit and restricted access |
| outbox_jobs | event, aggregate, payload, status, lease, attempts, idempotency key | unique key, index(status,lease_until); retry/dead-letter |

```mermaid
erDiagram
 USERS ||--o| CLIENT_PROFILES : owns
 USERS ||--o| SELLER_PROFILES : owns
 SELLER_PROFILES ||--o{ PORTFOLIO_PROJECTS : publishes
 PORTFOLIO_PROJECTS ||--o{ PORTFOLIO_MEDIA : contains
 CLIENT_PROFILES ||--o{ PROJECT_LISTINGS : posts
 PROJECT_LISTINGS ||--o{ PROPOSALS : receives
 SELLER_PROFILES ||--o{ PROPOSALS : submits
 PROPOSALS ||--o{ PROPOSAL_VERSIONS : has
 PROJECT_LISTINGS ||--o{ CONTRACTS : results_in
 PROPOSAL_VERSIONS ||--o{ CONTRACTS : informs
 CONTRACTS ||--o{ PROJECT_MILESTONES : contains
 CONTRACTS ||--|| ORDERS : creates
 PROJECT_MILESTONES ||--o{ MILESTONE_DELIVERIES : receives
 PROJECT_MILESTONES ||--o{ PAYMENT_ATTEMPTS : funds
 PROJECT_MILESTONES ||--o{ PAYOUTS : releases
 CONTRACTS ||--o{ CONVERSATIONS : contextualizes
 CONVERSATIONS ||--o{ MESSAGES : contains
 CONTRACTS ||--o| REVIEWS : receives
```

## Authorization and invariants

RLS default deny; public views expose only approved portfolio and published public project summaries. Client reads their own private projects and all their proposals. Seller reads own proposal and public/invited projects; private references require an unrevoked grant, and seller writes only own portfolio/proposals. Conversations and private objects require membership and parent authorization. Admin permissions are separately scoped and audited; verified admin status does not grant universal access by default. Service-role commands bypass RLS, so explicitly enforce identical checks. Test cross-tenant reads/writes, revocation, concurrent selection, status transitions, refund limits and milestone sums at database and API boundaries. Never cascade delete financial records; use retention and anonymization policy subject to legal requirements.
