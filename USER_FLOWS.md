# User flows

## Client hiring

```mermaid
flowchart TD
 A[Discover creatives or sign in] --> B[Create client profile]
 B --> C[Draft project: brief, category, INR budget, deadline]
 C --> D[Upload private reference files]
 D --> E{Validation and moderation}
 E -->|changes needed| C
 E -->|approved| F[Publish public or invite-only listing]
 F --> G[Receive proposals]
 G --> H[Compare portfolio, approach, price and milestones]
 H --> I[Shortlist and message]
 I --> J[Select seller and issue contract offer]
 J --> K{Seller accepts?}
 K -->|no or expired| H
 K -->|yes| L[Agree milestone and verify funding per approved flow]
 L --> M[Workspace, delivery and review]
 M --> N{Approve or request revision}
 N -->|revision| M
 N -->|approve| O[Provider settlement and reconciliation]
 O --> P[Complete contract and review]
```

Client can save draft, close a listing, withdraw an offer before acceptance, flag abuse or open a dispute. A failed upload retains draft; payment failure stays pending/unfunded; selection is protected against concurrent hires.

## Seller application

```mermaid
flowchart TD
 A[Register and select seller capability] --> B[Profile, skills and portfolio]
 B --> C[Verification and provider onboarding]
 C --> D[Discover visible projects]
 D --> E[Filter and inspect brief]
 E --> F[Write proposal, price, schedule and milestone plan]
 F --> G[Submit or save draft]
 G --> H{Client response}
 H -->|declined or withdrawn| D
 H -->|shortlisted| I[Discuss with client]
 I --> J{Contract offer}
 J -->|decline| D
 J -->|accept| K[Begin only after agreed funding confirmed]
 K --> L[Deliver and respond to revisions]
 L --> M[Approved milestone and verified payout]
```

Proposals are private to their author and client; sellers cannot see competitors' bids. Project references require an explicit client grant. Seller can edit/withdraw a submitted proposal only before selection, with version history.

## Project and milestone lifecycle

```mermaid
stateDiagram-v2
 [*] --> Draft
 Draft --> PendingReview: submit
 PendingReview --> Open: approve
 PendingReview --> Draft: changes requested
 Open --> Hiring: select offer
 Hiring --> Open: offer expires or declined
 Hiring --> InProgress: accepted and first milestone funded
 InProgress --> Submitted: seller delivers
 Submitted --> InProgress: revision requested
 Submitted --> Completed: final milestone approved and contract closed
 InProgress --> Disputed
 Submitted --> Disputed
 Disputed --> InProgress: resume
 Disputed --> Cancelled: resolved cancellation
 Open --> Closed: owner closes
 Completed --> [*]
 Cancelled --> [*]
 Closed --> [*]
```

The diagram simplifies multiple milestones: each repeats funding, work, delivery, approval and settlement independently; overall completion requires all required milestones closed and contractual conditions satisfied. A provider-confirmed transfer/settlement is tracked separately from client approval. Default review is explicit; inactivity goes to support, not assumed acceptance.
