# UI/UX blueprint

## Direction and design system

Use the [Buraq Lab reference](https://dribbble.com/shots/27487039-Premium-3D-Marketplace-Hero-Section) as inspiration for dark, spacious composition, bold typography and sculptural creative imagery, while designing an original identity. The reference page was accessible during the previous audit but the shot itself could not be visually verified; validate with the founder before claiming visual fidelity. Current CSS artwork and preview are early foundation, not final product design.

Tokens: near-black `#101012`, surface `#1B1B20`, light text `#F2F2F7`, secondary text `#B7B7C2`; validate the existing accent and every text/status combination for WCAG 2.2 AA. Define semantic tokens for borders, focus, success, error, warning, spacing on a consistent 4/8px scale, typography, corner radii and elevation. Choose properly licensed display and body typefaces; use fallbacks. Reserve gradients and 3D imagery for focal areas; prioritize actual portfolios. Optimize static artwork and provide reduced-motion and low-data alternatives.

Shared primitives: buttons/links with explicit states, labelled inputs, search and filters, project/proposal/portfolio cards, avatars, status chips, accessible dialogs/drawers, file upload progress, tables, timelines, skeletons and empty/error states. Semantic navigation, logical focus, keyboard support, visible focus, touch targets and readable contrast are mandatory. Client navigation centers projects, applicants and decisions; seller navigation centers discovery, proposals, work and earnings. Admin is a separate permissioned workspace.

## Page inventory

Each row lists purpose, key sections/components and action. E = empty, L = loading, X = error, M = mobile. Shared shells show account navigation and notifications; no placeholder controls should imply functionality.

| Page | Purpose, sections and primary action | E / L / X / M |
|---|---|---|
| Landing `/` | Editorial hero, original 3D art, categories, real curated portfolios and how it works; browse talent or post project. | E: hide unavailable modules; L: media skeleton; X: retry module; M: stack hero and CTAs. |
| Explore professionals `/creatives` | Search/filter seller cards, skills and availability; open profile. | E: clear filters; L: cards; X: retry preserving query; M: filter drawer. |
| Portfolios `/work` | Search creative projects and media; inspect work. | E: browse categories; L: media placeholders; X: retry; M: one-column gallery. |
| Category `/categories/[slug]` | Category intro, professionals and portfolio work; explore. | E: show related categories; L: cards; X: retry or 404; M: stacked filters. |
| Public profile `/creatives/[slug]` | Bio, skills, tools, verification meaning, portfolio and reviews; invite to project. | E: explain no reviews/work; L: profile skeleton; X: unavailable; M: stacked with contextual CTA. |
| Public portfolio detail `/work/[id]` | Project context, creator role and media gallery; view creator. | E: no media fallback; L: poster skeleton; X: media retry; M: accessible swipe/controls. |
| Auth and recovery `/auth/*` | Registration, verification, sign-in/reset; continue. | E: field help; L: submitting; X: generic credential error; M: single column. |
| Role onboarding `/onboarding` | Choose client, seller or both; explain roles; continue. | E: prompt selection; L: saving; X: retain selection; M: stacked cards. |
| Client dashboard `/client` | Project health, applicants, decisions and messages; create/open project. | E: start project; L: card skeletons; X: per-section retry; M: priority stack. |
| Post project `/client/projects/new` | Wizard: category, scope, budget/deadline, visibility, private references and review; save/publish. | E: guidance and draft; L: upload/save; X: retain input and retry; M: stepper, safe-area actions. |
| My projects `/client/projects` | Draft, open, active and closed projects; manage. | E: post first brief; L: cards; X: retry; M: cards/filter drawer. |
| Client project detail `/client/projects/[id]` | Brief, visibility, access grants, status, applicants and activity; review proposals. | E: no applicants and tips; L: skeleton; X: retain edits; M: stacked sections. |
| Received proposals `/client/projects/[id]/proposals` | Applicant cards, proposed price/timeline, shortlist, filters; inspect applicant. | E: no proposals; L: rows; X: retry; M: cards. |
| Compare applicants `/client/projects/[id]/compare` | Side-by-side scope, experience, portfolio, price and milestone terms; shortlist/select. | E: select applicants; L: columns; X: remove unavailable item; M: accessible horizontal scroll or stacked comparison. |
| Shortlist `/client/shortlist` | Saved candidates and associated project; open proposal/message. | E: explain shortlisting; L: cards; X: retry; M: single column. |
| Contract offer `/client/projects/[id]/offer` | Review chosen proposal, milestone scope, price, fees, revisions and IP; send offer. | E: select applicant first; L: save; X: retain form and show conflict; M: stepwise summary. |
| Shared workspace `/contracts/[id]` | Role-aware terms, activity, milestones, deliverables, messages and files; take authorized next action. | E: no updates; L: panels; X: preserve draft, generic unauthorized state; M: stacked tabs/actions. |
| Milestone and delivery `/contracts/[id]/milestones/[id]` | Scope, funding status, delivery versions and revision allowance; submit/approve/request revision. | E: no delivery; L: uploads/status; X: retry preserving request; M: stacked timeline. |
| Client payments `/client/payments` | Payment/refund history and verified status; inspect receipt. | E: no transactions; L: rows; X: stale/pending states; M: cards. |
| Client reviews `/client/reviews` | Eligible and submitted reviews; review completed contract. | E: no eligible contracts; L: rows; X: retain text; M: cards. |
| Client settings `/client/settings` | Profile, security, notification and privacy; save. | E: defaults; L: form skeleton; X: inline validation; M: stacked sections. |
| Seller onboarding `/seller/onboarding` | Role, skills, profile, portfolio and provider verification; submit. | E: checklist; L: upload/provider progress; X: resume and retry; M: stepper. |
| Seller dashboard `/seller` | Relevant opportunities, proposal responses, active milestones and earnings; discover projects. | E: profile checklist; L: cards; X: retry; M: priority stack distinct from client dashboard. |
| Discover projects `/seller/projects` | Search/filter visible briefs by category, skill, budget and deadline; inspect. | E: clear filters; L: cards; X: retain query; M: filter drawer. |
| Seller project detail `/seller/projects/[id]` | Public brief, client context, budget, deadline, skills and access status; apply. | E: no details beyond approved summary; L: skeleton; X: closed/unavailable; M: stacked CTA. |
| Proposal editor `/seller/projects/[id]/apply` | Cover letter, INR price, timeline and proposed milestones; save draft/submit. | E: guidance; L: save; X: retain draft and conflict message; M: stepwise form. |
| My proposals `/seller/proposals` | Drafts, submitted, shortlisted and outcomes; open or withdraw eligible proposal. | E: discover projects; L: rows; X: retry; M: cards. |
| Seller shortlist `/seller/proposals?status=shortlisted` | Filtered applications and next steps; open conversation. | E: explain status; L: cards; X: retry; M: stacked. |
| Active projects `/seller/contracts` | Contracts, milestones, deadlines and next actions; open workspace. | E: find projects; L: cards; X: retry; M: single column. |
| Portfolio management `/seller/portfolio` | Published and draft projects; edit or create. | E: add first project; L: cards; X: retry; M: stacked. |
| Portfolio editor `/seller/portfolio/new` | Project narrative, creative role, cover, image/video uploads and permissions; save/submit. | E: guidance; L: upload/scan progress; X: retry one file while keeping draft; M: reorder with accessible buttons. |
| Seller earnings `/seller/earnings` | Gross, fees, verified settlement and payout history; manage provider onboarding. | E: explain first payout; L: skeleton; X: last verified timestamp; M: cards. |
| Seller reviews `/seller/reviews` | Reputation, contract reviews and permitted responses; respond. | E: no reviews; L: cards; X: retry; M: stacked. |
| Seller settings `/seller/settings` | Profile, skills, availability, notification, security and payout settings; save. | E: defaults; L: form skeleton; X: retain edits; M: sections. |
| Messages `/messages` and `/messages/[id]` | Authorized conversation list, thread, composer and scanned attachments; send. | E: explain eligible conversation; L: thread skeleton; X: preserve unsent text/reconnect; M: list/detail navigation. |
| Admin `/admin` and queues | Verification, project/proposal moderation, disputes, payment exceptions, commission, reports, settings and audit; review with reason. | E: clear queue; L: rows; X: flag stale data/retry; M: cards/details with accessible actions. |
| Help, legal and errors `/help`, `/terms`, `/privacy`, `/404` | Support and recovery; contact or return. | E: navigation; L: content skeleton; X: fallback support path; M: readable column. |

Test actual keyboard flows, contrast, screen readers, responsive layouts, upload and network failure; avoid fabricated featured users, completed-project counts and reviews. Invite, application, contract, payment and messaging UI must reflect authorization and verified states.

## Foundation review and acceptance gaps — 2 December 2026

The preserved `/foundation` preview and current public marketplace share the near-black/charcoal palette, light text, lime accent, responsive layouts, visible-focus styles and reduced-motion rule in `src/styles/globals.css`. Reusable elements include `ButtonLink`, `Surface`, `Eyebrow`, `Badge`, the public `Shell`, section headings, project and creative cards, tags and illustrative portfolio treatments. The public preview has `/`, `/creatives`, `/creatives/[slug]`, `/projects`, `/projects/[slug]`, and `/foundation`; it does not implement posting, private proposals, shortlist, hiring, messaging or dashboards. UI and planning use custom briefs and proposals; no service packages are part of the MVP. The fictional profile “starting from” prices are illustrative, not packages or fixed offers: revisit whether indicative budgets are useful or confusing, and ensure final scope and pricing are negotiated in proposals.

Acceptance is **pending**, not granted by this audit. Design tokens currently cover core colors, radius and content width, but spacing, typography, elevation, breakpoints and semantic warning/error/focus values are not fully tokenized; many marketplace values are hardcoded in one large stylesheet. Typography is an Arial/Helvetica system stack, not a selected creative display/body pairing. Public navigation exists, but separate authenticated client and seller shells and mobile account navigation do not. Project cards and basic profiles exist; portfolio images are CSS illustrations, not a real accessible gallery. Proposal cards/comparison, private status indicators, message composer and conversation list, attachments, milestones/timeline, workspace and dashboard primitives are absent. Introduce those alongside their real role and permission flows rather than implying they are implemented.

Accessibility: skip links, form labels, visible focus and a `prefers-reduced-motion` rule exist; they are not proof of WCAG conformance. Check color contrast across all states, keyboard and focus order, zoom/reflow, target size, screen-reader naming and announcements, focus management for future dialogs, and real media alternatives. Prior browser checks showed no document-level overflow at 320/375/768/1440px; this review did not rerun them. Test Safari, Firefox and Chromium, iOS/Android, reduced motion and screen readers; no cross-browser or assistive-technology sign-off is recorded.

Technical debt: public components are compressed and tightly coupled to fixture types; isolate data contracts from preview fixtures and decompose shared UI before connecting a backend. Fixtures render in the production build and must be gated or replaced before deployment. Validate repeated or malformed search parameters and date/budget inputs before relying on the current search. `package.json` uses `latest` despite a lockfile; review supported, pinned dependency ranges separately. ESLint 9.39.5 produced an unsupported-version warning during the clean install. Git status is unknown until developer tools are restored. Keep existing work intact.
