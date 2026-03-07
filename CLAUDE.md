# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start development server (http://localhost:3000)
npm run build        # Build for production
npm run lint         # Run ESLint
npm run format       # Format code with Prettier
npm run format:check # Check formatting without writing
npm test             # Run all tests
npm run test:watch   # Run tests in watch mode
```

Run a single test file:
```bash
npx jest path/to/file.test.ts
```

Run a single test by name:
```bash
npx jest --testNamePattern="test name here"
```

## Local Development Setup

Requires two sets of environment variables in `.env.local`:
- `REDIS_URL` — for the `redis` package used in `lib/kv.ts` (URL mappings storage)
- `KV_REST_API_URL` + `KV_REST_API_TOKEN` — for `@vercel/kv` used in `lib/ratelimit.ts`

Pull from Vercel: `vercel env pull .env.local` (after `vercel link`).

## Architecture

Next.js 16 App Router app with React 19 and TypeScript. React Compiler is enabled (`reactCompiler: true` in `next.config.ts`).

**Request flow:**
1. `app/page.tsx` renders `components/ShortenForm.tsx` (client component)
2. Form POSTs to `app/api/shorten/route.ts` which validates URL, rate limits, generates ID, stores in Redis, returns `{ shortId, shortUrl, originalUrl }`
3. Visiting `/<shortId>` hits `app/[shortId]/page.tsx` (server component) which looks up the mapping and calls `redirect()` or `notFound()`

**Storage split — two separate backends:**
- `lib/kv.ts`: Uses the `redis` npm package (`REDIS_URL`) for storing/retrieving URL mappings. Keys are namespaced as `short:<shortId>`. The redis client skips `connect()` when `NODE_ENV === 'test'`.
- `lib/ratelimit.ts`: Uses `@vercel/kv` + `@upstash/ratelimit` (sliding window: 10 req / 10s, keyed by `x-forwarded-for` header).

**Short ID generation (`lib/shortId.ts`):** UUID v4 → parse to byte array → Base64 → URL-safe (replace `+`/`/`, strip `=`) → first 10 characters. Collision handling retries up to 3 times in the route handler.

## Testing

Jest with `jest-environment-jsdom`. Mocks live in `__mocks__/`:
- `__mocks__/@vercel/kv.ts` — mocks the kv client with `jest.fn()` stubs
- `__mocks__/uuid.ts` — deterministic UUID mock that varies by call count to produce unique short IDs

`lib/kv.test.ts` mocks the `redis` module directly. `lib/kv.connect.test.ts` tests the non-test connection branch by temporarily setting `NODE_ENV = 'production'` and using `jest.resetModules()`.

Husky runs a pre-commit hook (see `.husky/pre-commit`).
