# Meridian Initial Technical Audit

## Repository state

The repository initially contained only `CODEX_MASTER_PROMPT.md`, so there was no existing frontend, backend, test suite, CI, authentication, wallet, Stripe webhook, casino, sportsbook, admin, CMS, CRM or provider-integration code to preserve.

## Implementation plan applied

1. Scaffold a React 19 client using `src/index.tsx` and `src/App.tsx`.
2. Add a Meridian design-system foundation with light and dark design tokens, mobile-first layout and accessible navigation.
3. Add a versioned Express API under `/api/v1` with central request IDs, validation and error responses.
4. Add strongly typed shared domain types for wallet, ledger, KYC, operators, casino, sports and promotions.
5. Implement a server-authoritative in-memory wallet and immutable ledger module to establish financial invariants before database persistence.
6. Add a Stripe-only `PaymentProvider` abstraction and raw-body webhook route for verified Stripe payment events.
7. Add withdrawal reservation controls for South African bank-destination details and insufficient-balance protection.
8. Add first-pass casino, sportsbook, promotions and transaction APIs that are clearly adapter-backed seed data, not claimed live integrations.
9. Add CI configuration and unit tests for idempotent deposit credits and withdrawal overdraw prevention.

## Known next production phases

- Replace in-memory stores with MongoDB collections, unique indexes, sessions and transactions.
- Add custom authentication, sessions, email verification and role-based authorisation middleware.
- Persist webhook events with lifecycle states and retry/dead-letter handling.
- Add real Stripe test-mode integration tests using configured secrets.
- Expand KYC, responsible gambling, CMS, CRM, admin, risk, jobs and observability beyond the current foundation.
