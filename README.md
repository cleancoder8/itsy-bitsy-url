# Itsy Bitsy URL Shortener

A production-ready URL shortener built with Next.js, TypeScript, **Vercel KV**, and Tailwind CSS.

## Code Coverage

Coverage is measured with Jest (v8 provider). Run `npm run test:coverage` to regenerate.

| File                         | % Stmts | % Branch | % Funcs | % Lines | Uncovered Lines  |
| ---------------------------- | ------- | -------- | ------- | ------- | ---------------- |
| **All files**                | 92.96   | 93.18    | 86.66   | 92.96   |                  |
| app/layout.tsx               | 100     | 100      | 100     | 100     |                  |
| app/page.tsx                 | 100     | 100      | 100     | 100     |                  |
| app/[shortId]/page.tsx       | 100     | 100      | 100     | 100     |                  |
| app/api/shorten/route.ts     | 100     | 100      | 100     | 100     |                  |
| components/ShortenForm.tsx   | 82.07   | 76.92    | 66.66   | 82.07   | 42-43,157-168,176-199 |
| lib/kv.ts                    | 100     | 100      | 100     | 100     |                  |
| lib/ratelimit.ts             | 100     | 100      | 100     | 100     |                  |
| lib/shortId.ts               | 100     | 100      | 100     | 100     |                  |

## Features

- **Short ID Generation**: Uses UUID v4 -> Base64 -> Trimmed to 10 chars for secure, collision-resistant IDs.
- **Data Storage**: Powered by **Vercel KV** (Redis).
- **Rate Limiting**: Implemented using **Upstash Ratelimit** (backed by Vercel KV).
- **Modern Design**: Clean, minimal aesthetic inspired by Anthropic.
- **Performance**: Built on Next.js App Router.

## Getting Started

### Prerequisites

- Node.js 18+
- A Vercel account

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

### Local Development Setup

To run this app locally, you need to connect it to a Vercel KV instance.

1. **Create a Vercel Project**:

   - Go to your Vercel Dashboard.
   - Create a new project or use an existing one.

2. **Create a KV Database**:

   - In your Vercel project, go to the "Storage" tab.
   - Click "Create Database" and select **KV**.
   - Follow the prompts to create it.

3. **Link Local Project**:

   - Install Vercel CLI: `npm i -g vercel`
   - Link your project:
     ```bash
     vercel link
     ```
   - Pull environment variables:
     ```bash
     vercel env pull .env.local
     ```
   - This will download `KV_REST_API_URL` and `KV_REST_API_TOKEN` to `.env.local`.

4. **Run the Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) with your browser.

## Deployment

1. Push your code to the GitHub repository.
2. Import the repository in Vercel.
3. Ensure the KV database is connected to the project in Vercel.
4. Vercel will automatically deploy the app.

## Project Structure

- `app/`: Next.js App Router pages and API routes.
- `lib/`: Utility functions.
  - `shortId.ts`: ID generation logic.
  - `kv.ts`: Vercel KV client and helpers.
  - `ratelimit.ts`: Rate limiting logic.
- `components/`: React components.

## API

### POST /api/shorten

Request body:

```json
{
  "url": "https://example.com/very/long/url"
}
```

Response:

```json
{
  "shortId": "abc123xyz",
  "shortUrl": "https://your-domain.com/abc123xyz",
  "originalUrl": "https://example.com/very/long/url"
}
```
