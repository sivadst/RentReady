# RentReady

AI-powered renter protection app: document issues, fight deposit theft, know your rights.

## Tech Stack
- Next.js 14 App Router (PWA)
- Tailwind CSS + shadcn/ui
- Prisma ORM + PostgreSQL
- Cloudflare R2 for Image Storage
- NextAuth.js
- Google Gemini SDK for AI integration
- Stripe Subscriptions
- @react-pdf/renderer for evidence report generation

## Setup

1. Copy `.env.example` to `.env` and fill in the values.
2. Run `npm install`
3. Run `npx prisma db push`
4. Run `npm run dev`
