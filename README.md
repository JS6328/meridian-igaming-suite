# Meridian iGaming Suite

Meridian is a production-oriented white-label Casino and Sportsbook foundation for regulated South African operators. The project includes a React 19 player application, an Express API, a server-authoritative wallet and immutable ledger model, Stripe-only deposit abstraction, withdrawal state architecture, KYC/responsible-gambling surfaces, provider-adapter boundaries and British English copy.

## Commands

- `npm run dev` starts the web app.
- `npm run build` type-checks and builds the client.
- `npm run test` runs unit tests for financial controls.
- `npm run lint` runs ESLint.

## Architecture

Financial events follow: external provider → verified webhook → internal transaction → immutable ledger → accounted balance → API → frontend. The browser never mutates authoritative balances.

## Environment

Copy secrets into environment variables only. Never commit Stripe, MongoDB, Resend, KYC, provider or authentication secrets.
