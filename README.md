# Nexsure Co — Insurance Operations Platform

> **Next Level Insurance Operations** · Built with Next.js 14, Supabase, TypeScript, and Tailwind CSS

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/nexsure-platform)

---

## Tech Stack

| Layer        | Technology                        |
|-------------|-----------------------------------|
| Framework    | Next.js 14 (App Router)           |
| Language     | TypeScript 5 (strict)             |
| Database     | Supabase (PostgreSQL + RLS)       |
| Auth         | Supabase Auth (Email + OAuth)     |
| Storage      | Supabase Storage                  |
| Realtime     | Supabase Realtime (WebSockets)    |
| Styling      | Tailwind CSS 3                    |
| State        | Zustand + TanStack Query          |
| Deployment   | Vercel                            |

---

## Quick Start

### 1. Clone & install
```bash
git clone https://github.com/YOUR_USERNAME/nexsure-platform
cd nexsure-platform
npm install
```

### 2. Set up environment
```bash
cp .env.example .env.local
# Fill in your Supabase credentials — see .env.example for all variables
```

### 3. Set up Supabase
1. Create project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** → paste contents of `supabase/schema.sql` → **Run**
3. Enable **Realtime** on: `messages`, `notifications`, `claims`
4. Storage buckets are created automatically by the schema

### 4. Run locally
```bash
npm run dev        # http://localhost:3000
npm run type-check # TypeScript check
npm run lint       # ESLint
```

---

## Deploy to Vercel

### Option A — One-click (recommended)
Click the **Deploy with Vercel** button above.

### Option B — CLI
```bash
npm i -g vercel
vercel login
vercel --prod
```

### Option C — GitHub Integration
1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your GitHub repo
4. Add environment variables (see below)
5. Deploy

### Required Environment Variables (Vercel Dashboard)
```
NEXT_PUBLIC_SUPABASE_URL          → Supabase project URL
NEXT_PUBLIC_SUPABASE_ANON_KEY     → Supabase anon/public key
SUPABASE_SERVICE_ROLE_KEY         → Supabase service role key (server only)
NEXT_PUBLIC_SITE_URL              → https://your-app.vercel.app
CRON_SECRET                       → Random 32-char string
```

---

## Project Structure

```
nexsure-platform/
├── src/
│   ├── app/                   # Next.js App Router pages
│   │   ├── api/               # API Route Handlers
│   │   │   ├── health/        # GET /api/health
│   │   │   └── cron/          # Scheduled jobs
│   │   ├── auth/              # Auth pages
│   │   │   ├── login/
│   │   │   ├── signup/
│   │   │   └── callback/      # OAuth callback
│   │   └── dashboard/         # Protected app pages
│   ├── components/            # React components
│   │   ├── auth/              # Auth forms
│   │   ├── claims/            # Claims UI
│   │   ├── chat/              # Realtime chat
│   │   ├── dashboard/         # Dashboard widgets
│   │   ├── admin/             # Admin panels
│   │   └── shared/            # Buttons, cards, etc.
│   ├── context/               # React context providers
│   │   ├── SupabaseProvider   # Supabase client context
│   │   └── QueryProvider      # TanStack Query
│   ├── hooks/                 # Custom React hooks
│   │   ├── useClaims.ts
│   │   ├── useMessages.ts
│   │   ├── useNotifications.ts
│   │   ├── useFileStorage.ts
│   │   └── useAuth.ts
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts      # Browser Supabase client
│   │   │   ├── server.ts      # Server Supabase clients
│   │   │   └── middleware.ts  # Auth middleware
│   │   └── env.ts             # Validated env variables
│   ├── types/
│   │   └── supabase.ts        # Generated DB types
│   ├── utils/                 # Helper functions
│   └── styles/
│       └── globals.css
├── supabase/
│   └── schema.sql             # Full DB schema + RLS + triggers
├── public/                    # Static assets
├── .env.example               # Environment variable template
├── .gitignore
├── middleware.ts              # Route protection
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── vercel.json
└── package.json
```

---

## Features

- **Authentication** — Email/password + Google/GitHub OAuth, session persistence
- **Claims Management** — Full CRUD with real-time status updates
- **Live Chat** — WebSocket-powered messaging per claim
- **File Storage** — Drag-and-drop uploads to Supabase Storage
- **Notifications** — Real-time push via Supabase postgres_changes
- **Role-Based Access** — Customer / Adjuster / Manager / Admin
- **Activity Log** — Full audit trail with JSONB metadata
- **Analytics** — Charts and KPI dashboard
- **Arabic/RTL** — Full bilingual support
- **Dark Mode** — System-aware theme switching
- **Mobile Responsive** — Works on all screen sizes

---

## License

Private — © 2026 Nexsure Co. All rights reserved.
