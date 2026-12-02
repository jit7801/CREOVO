# Business model and India-first operating decisions

CREOVO matches client-funded custom creative projects with independent sellers. Candidate revenue is a commission on completed milestone transactions. The fee rate, payer, incidence of taxes, refund treatment and timing are **undecided**; do not hardcode assumptions. Display the client total, seller gross, platform fee, applicable taxes and net before acceptance; snapshot a versioned policy on each contract/milestone. Worked examples for product discussion must be clearly hypothetical and avoid a legal or tax conclusion.

## Funds flow and research, checked 2 December 2026

Preferred candidate: provider-hosted INR checkout, Razorpay Orders and potentially Route linked accounts to transfer funds to verified sellers. Razorpay describes marketplace splits, linked accounts, settlement holds and reversals, but that marketing capability is not approval of CREOVO's exact project/milestone arrangement. Obtain written confirmation on onboarding, permitted use, hold durations, split mechanics, refund/reversal and chargeback liability, disputes, KYC, settlement timing, fees, API limits and whether milestone pre-funding and release after acceptance are supported for this business. [Razorpay Route](https://razorpay.com/route/); [Razorpay transfer details](https://razorpay.com/docs/api/payments/route/fetch-transfers-for-a-settlement/?preferred-country=IN).

[RBI's payment aggregator directions](https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12896), updated 11 November 2026, set requirements for entities undertaking regulated PA activity, including settlement and due diligence. CREOVO must obtain India-qualified legal and provider advice on its own role and money flow; a provider's escrow obligations do not mean CREOVO may call its feature escrow or operate a wallet. Confirm customer contracts, grievance procedures, GST/invoicing, TDS/TCS, KYC, payout and data retention treatment. Block payments launch until signed off. Offer no unsupported guarantee of funds or settlement date.

Razorpay's [security checklist](https://razorpay.com/security/checklist/) calls for server-side checkout signature validation and trusted order IDs. Its [webhook guidance](https://hdfcbank-collectnow-docs.razorpay.com/webhooks/validate-test/) describes raw-body signature checks, event deduplication and out-of-order delivery. Apply these to provider-confirmed capture and reconciliation; sandbox behavior alone does not prove production settlement.

## Marketplace operations

Seed a curated, vetted seller cohort across the six categories and acquire real client briefs. Moderate spam and IP abuse, monitor proposal quality and communicate selection outcomes fairly. Track take rate, gross merchandise value, completed-project contribution margin, payment and media costs, support/dispute costs, acquisition cost, repeat use and time to first response. No production targets or fee rates are assumed. Review concentration, off-platform leakage and payout exceptions without invasive monitoring.

Future revenue experiments, including subscriptions or featured placements, require separate research, transparent ranking disclosures and a fair free experience. International expansion requires a separate cross-border payments, tax, currency, sanctions and data-transfer review.
