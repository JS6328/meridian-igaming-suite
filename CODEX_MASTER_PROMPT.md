# MERIDIAN iGAMING PLATFORM — MASTER CODEX ENGINEERING PROMPT

## Mission

You are the lead staff-level engineer, principal architect, security engineer, backend engineer, frontend engineer and product engineer responsible for building Meridian iGaming Platform.

This is NOT a toy project, prototype, proof of concept, superficial UI exercise, mock-up or generic AI-generated demo.

Build a serious, production-oriented, white-label iGaming platform intended to compete at the product-quality level of leading modern operators such as Roobet, while maintaining an original Meridian identity and a clean, maintainable architecture.

The platform is intended for the South African market and must be designed around the requirements of a properly licensed and regulated operator. Compliance, responsible gambling, KYC/AML, age verification, payment compliance, financial integrity, auditability, security, player protection and operator controls are first-class architectural concerns.

## 1. Audit the existing repository first

Before modifying code, inspect the entire repository. Understand the existing frontend, backend, React version, React Compiler configuration, TypeScript, Node.js, Express, MongoDB, authentication, authorisation, sessions, users, wallet, ledger, deposits, withdrawals, Stripe, webhooks, email, background jobs, casino, sportsbook, admin, CMS, CRM, KYC, responsible gambling, promotions, VIP, notifications, configuration, feature flags, tests, CI/CD, logging, monitoring, security and UI.

Identify working, broken, partial and missing functionality, security weaknesses, financial-accounting risks, UX problems, accessibility problems, performance problems, architectural problems, dead/duplicated code, fake/mock implementations, incorrect British English and broken Stripe webhook behaviour.

Do not blindly rewrite working functionality. Preserve working functionality unless there is a demonstrable architectural reason to change it. Produce an initial technical audit and implementation plan before making large architectural changes.

## 2. Core objective

Build a complete white-label iGaming technology platform containing Casino, Live Casino, Sportsbook, Wallet, Payments, Player Account, KYC/AML architecture, Responsible Gambling, Promotions, Bonuses, VIP/Loyalty, CRM, CMS, Admin, Risk/Fraud tooling, Reporting, Analytics, Notifications, Support architecture, Audit Logging, White-label configuration, Operator management, Provider integrations, Background jobs, Email infrastructure, CI/CD and production observability.

The system must be designed so that an operator can configure its brand and launch a complete Casino + Sportsbook experience without modifying the core platform.

## 3. Technology stack

Use modern, production-ready technology.

Frontend:
- React 19
- React Compiler
- TypeScript
- TanStack Query
- React Context where appropriate
- Tailwind CSS v4
- Modern browser APIs
- Mobile-first architecture
- Accessible component architecture
- Custom Meridian design system

The frontend entry point must be `src/index.tsx` and `src/App.tsx`. Do NOT introduce `main.tsx`. Do not introduce React Server Components unless explicitly required by the existing architecture. The frontend is a client-side React application.

Backend:
- Current stable production-ready Node.js
- Current stable production-ready Express.js
- TypeScript
- REST APIs where appropriate
- Webhooks
- Background processing
- Structured logging
- Strong validation
- Centralised error handling

Use the newest stable production versions appropriate for the project; do not blindly choose unstable versions merely because they are newer.

## 4. Database and infrastructure

Use MongoDB with proper indexes, transactions where appropriate, atomic operations, schema validation, strong domain modelling, financial consistency and concurrency controls.

Use production-grade infrastructure for background jobs, queues, email, authentication, monitoring, error tracking, CI/CD, secrets and external provider integrations. Every dependency must have a clear architectural purpose.

## 5. TypeScript

TypeScript is mandatory throughout the application. Use strict TypeScript. Do not solve errors with `any` unless genuinely unavoidable and documented. Prefer `unknown`, type guards, generics, discriminated unions, branded types and utility types including `Omit`, `Pick`, `Partial`, `Required`, `Readonly`, `Record`, `Extract`, `Exclude`, `ReturnType` and `Awaited`.

Use strong domain types for users, sessions, wallets, money, currency, transactions, deposits, withdrawals, bets, games, sports, events, markets, odds, promotions, bonuses, KYC, VIP, notifications, operators, admin users, payment events and webhook events.

Financial values must not be represented casually as floating-point numbers. Prefer minor units or another deterministic representation. Never perform authoritative financial calculations using JavaScript floating-point arithmetic. The server determines amount, currency, balance, fees, limits and status.

## 6. Repository structure

Keep the architecture simple. Do NOT introduce a `/features` directory.

Preferred structure:

src/
  App.tsx
  index.tsx
  pages/
  components/
  hooks/
  contexts/
  utils/
  api/
  types/

public/

Use barrel imports and exports throughout deliberate public directory APIs, for example `components/index.ts`, `hooks/index.ts`, `contexts/index.ts`, `utils/index.ts`, `api/index.ts` and `types/index.ts`. Avoid circular dependencies.

Use camelCase naming where appropriate. Avoid unnecessary filename suffixes such as `.service.ts`, `.manager.ts` or `.handler.ts` unless there is a genuine architectural reason.

## 7. British English

British English is mandatory throughout the codebase and user-facing application, including comments, documentation, README files, errors, validation, emails, CMS, admin UI, CRM UI, accessibility labels, file/folder names where natural language is involved, tests and fixtures.

Use colour, customise, optimise, authorise, favourite, organisation, centre, cancelled, personalised and recognised. Do not accidentally introduce American English.

## 8. No AI slop

The application must look like it was designed and engineered by a senior product team. Avoid generic AI-dashboard aesthetics, excessive gradients, excessive glassmorphism, arbitrary shadows, huge headings, generic purple/blue AI styling, decorative UI with no purpose, repeated card grids, fake statistics, placeholder copy, Lorem ipsum, dead buttons, fake transactions, inconsistent icons, typography, spacing or design rules.

Design around information hierarchy, iGaming-appropriate density, clear calls to action, fast navigation, strong typography, consistent spacing, meaningful colour usage, clear financial states, excellent mobile UX, efficient betting workflows, high-quality interaction design, accessibility and performance.

## 9. Meridian design system

Create a proprietary Meridian design system using Tailwind CSS v4. Support first-class light and dark themes; do not merely invert colours.

Create central design tokens for background, surface, elevated surface, text, muted text, borders, primary, secondary, success, warning, danger, information, betting states, live states, bonus states and financial states. Define typography, spacing, radius, shadow, motion, breakpoints, containers and z-index layers. Animations must have purpose and respect reduced-motion preferences.

## 10. Mobile-first

The primary player experience is mobile-first, particularly Android smartphones. Support small mobile, large mobile, tablet, laptop, desktop and large desktop. Do not simply shrink desktop layouts. Use appropriate mobile interaction patterns such as bottom navigation, bottom-sheet bet slip, mobile wallet, mobile search, horizontal sport selectors, touch-friendly odds, swipeable game sections, mobile account navigation and sticky action areas where appropriate.

## 11. Application shell and navigation

Build a unified player shell. Primary navigation: Home, Casino, Live Casino, Sports, Promotions and VIP. Header: brand, search, wallet/balance, currency selector where supported, Deposit, notifications and account. Mobile navigation: Home, Casino, Sports, Promotions and Wallet.

The balance should be prominent, for example `R100,000.00`. Its dropdown should contain available balance, bonus balance, supported balances/currencies, Deposit, Withdraw and Transactions. Desktop can show a prominent Deposit CTA. Mobile must prioritise balance, Deposit and Account without overcrowding.

Displayed balance must come from the authoritative backend API. Use TanStack Query for wallet data. React state is never the financial source of truth.

## 12. Wallet and ledger

Implement available balance, bonus balance, pending/locked balances where applicable, currency/account representation, transaction history, deposits and withdrawals.

Do not treat `user.balance` as sufficient production accounting. Use an immutable ledger architecture. Every financial event should contain a unique ID, user ID, operator ID, currency, amount, direction, transaction type, status, internal reference, provider reference, idempotency key where applicable, timestamps and audit information. Balance changes must be attributable to ledger events.

The authoritative financial chain is:

External provider -> verified event -> internal transaction -> immutable ledger -> accounted balance -> API -> frontend

Never allow a player to directly mutate financial state.

## 13. Stripe-only payment architecture

Meridian is Stripe-only for the initial payment implementation. Do not build multiple competing payment processors. Abstract Stripe behind an internal `PaymentProvider` interface with a `StripePaymentProvider` implementation. Use only actual Stripe capabilities available to the configured Stripe account, country and product. Do not invent unsupported Stripe APIs.

## 14. Custom branded authentication

Provide custom Meridian-branded registration, login, logout, email verification, forgot/reset password, session management, security settings, MFA/2FA where appropriate, device/session management, account recovery and security notifications. Do not expose a generic third-party authentication UI unless technically unavoidable. Do not implement homemade cryptography; use a reputable authentication solution internally while maintaining a custom Meridian frontend.

## 15. Authorisation

Implement explicit role-based access control, for example PLAYER, SUPPORT, CRM, RISK, KYC, FINANCE, MARKETING, CONTENT_MANAGER, OPERATOR_ADMIN and SUPER_ADMIN. Never rely solely on frontend route protection. Every privileged backend endpoint must enforce authorisation.

## 16. Custom deposits

Create a custom Meridian-branded deposit experience. The backend validates amount and currency, creates the Stripe payment object and the verified Stripe webhook is what causes the internal financial transaction and ledger credit. Never credit a wallet because the frontend says payment succeeded.

Flow:

Player -> custom deposit form -> backend validation -> Stripe -> verified webhook -> idempotency check -> internal transaction -> ledger -> wallet -> notification -> frontend refetch

States should include idle, validating, processing, requires action, succeeded, failed, cancelled and pending.

## 17. Stripe webhooks

The existing Stripe webhook implementation is known to be broken. Treat this as high priority. Audit raw body handling, signature verification, event persistence, idempotency, transactions, ledger, wallet, notifications and retries.

Implement raw-body handling where required, Stripe signature verification, event persistence, idempotency, safe retries, duplicate-event protection, event status, failure logging, retry/dead-letter strategy where appropriate, transaction state transitions, ledger updates and notifications.

Webhook lifecycle should be `RECEIVED -> VERIFIED -> PERSISTED -> PROCESSING -> COMPLETED`, or `FAILED -> RETRY_SCHEDULED`. Never process the same financial event twice.

## 18. Custom withdrawals

Create a custom Meridian withdrawal experience with available balance, amount, South African bank destination, bank, account holder, account number, branch code and account type where required. Before confirmation display amount, fees, net amount, destination and estimated processing time.

States: REQUESTED, VALIDATING, PENDING_REVIEW, APPROVED, PROCESSING, COMPLETED, FAILED, REJECTED, CANCELLED.

Withdrawals require server-side authentication, authorisation, KYC checks, account status checks, balance checks, limits, velocity checks, risk checks, duplicate-request protection, idempotency, destination validation and audit logging.

Do not claim instant settlement unless the actual payout mechanism supports it.

## 19. South African bank payouts

Design withdrawal around South African bank accounts. Do not invent Stripe capabilities. Use actual payout capabilities available to the configured Stripe account and operating entity. If Stripe cannot perform the required direct-to-bank payout flow, isolate payouts behind a `PayoutProvider` interface so an authorised payout mechanism can be introduced without rewriting wallet, ledger, withdrawal UI or state machine.

Do not use personal wallets or personal bank accounts as production custody/payment infrastructure.

## 20. KYC/AML and responsible gambling

Create provider-agnostic KYC architecture with NOT_STARTED, PENDING, IN_REVIEW, VERIFIED, REJECTED and EXPIRED states. Support identity, address, document and age verification, verification history, manual review and audit trails. AML/risk architecture should support suspicious-activity flags, transaction monitoring, velocity checks, duplicate-account detection, risk scoring, manual review and sanctions/PEP provider integration architecture.

Implement deposit limits, loss limits, wager limits, session limits, reality checks, cooling-off, self-exclusion, gambling history and account restrictions. Enforce controls server-side and make them easy to find.

## 21. Casino

Build a complete casino experience with All, Popular, New, Slots, Jackpots, Live Casino, Table Games, Blackjack, Roulette, Baccarat, Crash, Originals, Favourites and Recently Played. Support search, filtering, sorting, providers, categories, RTP/volatility where available, favourites, game launch and demo mode where legally appropriate.

Use provider adapters for providers such as Pragmatic Play, Evolution, NetEnt, Play'n GO, Hacksaw Gaming, Red Tiger and Push Gaming. Do not pretend fake data is a real provider integration. Operators must be able to enable/disable providers and synchronise game catalogues. Provider credentials remain server-side.

## 22. Original games and provably fair

Support Meridian Original games such as Crash, Dice, Mines, Plinko, Roulette and Blackjack where legally and technically appropriate. Real-money games must be server-authoritative. Never generate authoritative outcomes in the browser.

For provably-fair games support server seed, client seed, nonce, commitment/hash, deterministic verification and a player-facing verification mechanism. Never reveal the server seed before it is safe.

## 23. Live Casino

Support Roulette, Blackjack, Baccarat, Game Shows and VIP tables using provider adapters. Do not embed provider-specific assumptions into core game logic.

## 24. Sportsbook

Build a complete sportsbook architecture covering Football, Tennis, Basketball, Rugby, Cricket, Horse Racing, Golf, Boxing, MMA, Motorsport and Esports. Support prematch, live, competitions, events, markets, selections, odds, bet slip, singles, multiples, accumulators, cash-out architecture where supported, My Bets, settlement, void, cancellation and result processing.

Use provider/feed adapters. The client never determines whether a bet is accepted.

Flow: client selection -> backend -> event/market/odds validation -> wallet validation -> risk checks -> stake validation -> accepted/rejected -> ledger -> bet -> response.

Handle odds changes, suspended markets, insufficient balance, limits, account restrictions, responsible gambling restrictions, KYC restrictions and risk rejection.

## 25. Bet slip

Build a premium responsive bet slip supporting single, multiple and accumulator bets, stake, potential return, odds changes, selection removal, clear, confirmation and error states. On mobile use a bottom sheet; on desktop use a persistent side panel where appropriate.

## 26. Promotions and VIP

Build a configurable promotions engine for welcome offers, deposit bonuses, free spins, cashback, reload bonuses, sports bonuses, casino bonuses, tournaments and VIP offers. Eligibility is backend-controlled. Track ISSUED, ACTIVATED, WAGERING, COMPLETED, EXPIRED and CANCELLED.

Create configurable VIP levels such as Bronze, Silver, Gold, Platinum and Diamond, with cashback, bonuses, limits, personal offers, support priority and rewards.

## 27. CRM

Create a custom CRM supporting player search, profiles, segmentation, tags, notes, activity, deposits, withdrawals, bets, casino activity, bonuses, VIP, KYC, risk and communication history. CRM actions must be authorised and audited.

## 28. CMS

Create a custom CMS for homepage sections, banners, promotions, casino categories, game ordering, provider visibility, sportsbook content, navigation, footer, announcements, help content and responsible-gambling content. Support DRAFT, REVIEW, PUBLISHED, SCHEDULED and UNPUBLISHED.

## 29. Admin

Create a serious admin platform for players, active users, deposits, withdrawals, GGR, NGR, bets, casino wagers, sports wagers, KYC cases, risk alerts, revenue and payment failures. Never fabricate statistics. If a metric is unavailable, represent it as unavailable rather than inventing it.

## 30. Risk and fraud

Support player risk score, deposit/withdrawal velocity, multiple-account indicators, unusual betting behaviour, payment anomalies, chargeback indicators, suspicious-activity flags and manual restrictions. Risk decisions must be auditable.

## 31. Background jobs

Use a proper queue/job system for email sending, payment reconciliation, webhook processing, KYC synchronisation, game catalogue synchronisation, sports synchronisation, bet settlement, promotion expiry, VIP calculations, notifications, reports, cleanup and risk calculations. Jobs must be idempotent, retryable, observable and failure-aware.

## 32. Email and notifications

Use Resend for transactional email: welcome, verification, password reset, deposit, withdrawal, security, KYC, bonus, VIP and responsible-gambling notifications. All content must use British English. Support in-app notifications, email and push architecture where appropriate, with notification preferences.

## 33. Observability and audit

Implement structured logging, request IDs, correlation IDs, error tracking, metrics, job monitoring, webhook monitoring and payment monitoring. Never log passwords, private keys, authentication secrets, sensitive payment credentials or unnecessary personal information.

Important actions must produce immutable audit records, including admin login, player restrictions, KYC decisions, withdrawal approvals/rejections, bonus adjustments, manual balance adjustments, configuration changes, CMS publication, provider configuration, risk decisions and payment reconciliation.

## 34. White-label architecture

Support multiple operators/brands with configurable brand, logo, domain, theme, supported currencies, casino providers, sportsbook providers, games, promotions, VIP configuration, navigation, legal content, responsible-gambling settings, payment configuration, KYC provider, email branding and CMS configuration.

Do not hard-code Meridian into the core engine. Meridian is the platform; operators can use different brands.

## 35. API design

Create versioned APIs such as:

/api/v1/auth
/api/v1/users
/api/v1/wallet
/api/v1/transactions
/api/v1/payments
/api/v1/webhooks
/api/v1/casino
/api/v1/sports
/api/v1/bets
/api/v1/promotions
/api/v1/vip
/api/v1/kyc
/api/v1/notifications
/api/v1/admin
/api/v1/cms
/api/v1/crm

Use strong request validation, response schemas, authentication, authorisation, rate limiting, consistent errors, request IDs and proper HTTP semantics.

## 36. Validation and security

Validate at every boundary: request bodies, queries, route parameters, webhooks, payment events, wallet operations, betting requests and admin actions. The client is never trusted.

Perform a security review covering OWASP Top 10, XSS, CSRF where applicable, injection, authentication attacks, session attacks, rate limiting, brute force, privilege escalation, IDOR, SSRF, webhook forgery, replay attacks, race conditions, double spending, duplicate payments, duplicate bets and concurrent withdrawals/bets.

## 37. Concurrency

Pay particular attention to concurrent requests. For example, if the balance is R100 and two simultaneous R100 withdrawals arrive, both must not succeed. Use appropriate database transactions, atomic operations, reservations and concurrency controls. Apply the same reasoning to bets, bonuses, deposits and withdrawals.

## 38. Testing

Implement unit, integration, API, database, authentication, wallet, payment, webhook, betting, promotion, KYC, admin-authorisation and end-to-end tests.

Especially test duplicate/failed/replayed Stripe webhooks, concurrent withdrawals, concurrent bets, insufficient balance, suspended markets, changed odds, restricted players, KYC-restricted players, bonus abuse, invalid authentication and privilege escalation.

## 39. CI/CD and environments

Every pull request should run formatting, linting, type checking, unit/integration tests, build and appropriate security/dependency checks. Production deployment should only happen after required checks pass.

Support development, test, staging and production environments. Never commit Stripe secrets, database credentials, authentication secrets, Resend keys, provider credentials or private wallet credentials.

## 40. Home page

Build a configurable home page with announcement, maintenance, hero, promotions, popular games, continue playing, featured games, live casino, jackpots, new releases, recommended games, sports highlights, live betting, upcoming events, tournaments, VIP, providers, responsible gambling and support sections.

Use one reusable section system where appropriate. Section configuration should determine whether it renders cards, carousel, promotional banner, provider list, sports events, game grid, CTA or other supported content. Do not create duplicated section components unnecessarily.

Support operator-controlled maintenance mode for the entire platform or individual Casino, Sportsbook and payment areas, including scheduled maintenance and custom messaging.

## 41. Frontend state and API layer

Use React Context only for genuinely application-wide state such as AuthContext, ThemeContext, OperatorContext and UIContext. Use TanStack Query for server state and local component state for ephemeral UI state.

Do not scatter raw fetch calls through components. Create a central API layer such as `api/auth.ts`, `api/wallet.ts`, `api/payments.ts`, `api/casino.ts`, `api/sportsbook.ts`, `api/promotions.ts` and `api/profile.ts`, with hooks around operations.

## 42. Provider abstractions

External integrations should use adapters such as `CasinoProvider`, `SportsbookProvider`, `KycProvider`, `PaymentProvider`, `PayoutProvider` and `EmailProvider`. Core platform logic must not be tightly coupled to one provider. Stripe is the current payment provider. Payout capability must be based on actual supported functionality and authorised integrations.

## 43. No personal crypto wallets

Do not use a developer's personal cryptocurrency wallet as production custody. Do not put private keys in React, browser storage, source code, GitHub or client-visible configuration. If crypto is introduced later, use appropriate custody/payment infrastructure suitable for the operator's legal and security requirements. The initial platform is Stripe-only.

## 44. Player experience

A player should be able to register, verify email, log in, complete KYC, deposit, browse Casino, launch games, browse Live Casino, browse Sportsbook, select odds, build a bet slip, place bets, view bets, withdraw, view transactions, claim bonuses, progress through VIP, manage responsible-gambling controls, manage profile/security and access support.

Every workflow must have appropriate loading, success, error, empty, restricted and pending states.

## 45. Accessibility, SEO and performance

Use semantic HTML, keyboard navigation, focus management, screen-reader labels, sufficient contrast, accessible form validation, accessible dialogues, reduced motion and appropriate touch targets.

Optimise initial load, code splitting, lazy loading, images, fonts, API caching, query invalidation, rendering, mobile network usage and Core Web Vitals. Public pages should have appropriate metadata, titles, descriptions, canonicals, structured content and social metadata. Do not expose private player pages to search engines.

## 46. Development workflow

Work incrementally:

1. Repository audit.
2. Architecture corrections.
3. Design system.
4. Authentication.
5. Domain model.
6. Wallet/ledger.
7. Stripe.
8. Webhooks.
9. Casino.
10. Sportsbook.
11. Promotions/VIP.
12. KYC/responsible gambling.
13. CRM.
14. CMS.
15. Admin.
16. Background jobs.
17. Email/notifications.
18. Testing.
19. Security.
20. Performance.
21. UX.
22. CI/CD.
23. Production-readiness review.

At the end of every phase: format, lint, typecheck, test, build, inspect errors, fix regressions and review the diff.

Before each significant implementation: inspect existing code, understand surrounding architecture, reuse working abstractions, make the smallest coherent architectural change, implement strongly typed code, test, lint, typecheck, build and review the diff.

## 47. Final quality standard

The finished Meridian platform must be production-oriented, mobile-first, responsive, secure by design, strongly typed, well tested, observable, maintainable, white-label capable, Casino capable, Sportsbook capable, Stripe payment capable, payout-architecture capable, KYC-ready, responsible-gambling aware, CMS-driven, CRM-enabled, admin-controlled, provider-agnostic, beautiful, fast, accessible and written in British English.

MOST IMPORTANTLY: do not stop at making the UI look good, do not stop at making the build pass, and do not stop at making mock data appear correct. Make the existing application genuinely functional from browser through API, database, financial ledger, background jobs and external integrations wherever those integrations are available.

If something is broken, investigate the root cause. If something is missing, implement it. If something is insecure, fix it. If something is duplicated, consolidate it. If something is fake, replace it with the correct architecture. If something is visually poor, redesign it. If something is unclear, choose the simpler maintainable architecture.

Never sacrifice financial correctness or security for visual convenience.

The final codebase should be something a senior engineering team could continue developing for years, not a one-off AI-generated codebase.
