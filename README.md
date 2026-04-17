# Memora — AI Second Brain SaaS

> Save anything. Ask anything. Never lose a good idea again.

**100% free to launch.** Zero AI subscription costs. Zero upfront fees.

---

## Tech Stack — Everything Free

| Service | What For | Free Tier |
|---|---|---|
| **Next.js 14** on Vercel | Frontend + API | Free hobby tier |
| **Supabase** | PostgreSQL database | 500 MB free |
| **Clerk** | Auth (social login, email) | 10,000 users/month free |
| **Google Gemini API** | AI summaries, Q&A, connections | 1,000 req/day free, **no credit card** |
| **Groq API** | AI fallback (Llama 3.3 70B) | Free, **no credit card** |
| **Stripe** | Payments | Free to set up, 2.9%+30¢ per transaction |
| **AWS S3** | File uploads | 5 GB free for 12 months |
| **Upstash Redis** | Rate limiting | 10,000 req/day free |
| **Resend** | Emails | 3,000 emails/month free |

**Monthly cost to launch: $0.00**

---

## Get your free AI API keys (2 minutes each)

### Google Gemini (Primary AI)
1. Go to **aistudio.google.com**
2. Click **"Get API key"** → **"Create API key in new project"**
3. Copy the key → paste as `GEMINI_API_KEY`

No credit card. No billing. Works immediately.
Free limits: 1,000 req/day (Flash-Lite) · 250/day (Flash) · 100/day (Pro)
The app automatically rotates across models to stay within free limits.

### Groq (Fallback AI — kicks in if Gemini rate limits)
1. Go to **console.groq.com**
2. Sign up → **"API Keys"** → **"Create API Key"**
3. Copy the key → paste as `GROQ_API_KEY`

No credit card. Runs Llama 3.3 70B and Mixtral for free.

---

## Quick Start

```bash
# 1. Install
git clone https://github.com/yourname/memora.git
cd memora
npm install

# 2. Environment
cp .env.example .env.local
# Fill in .env.local (see Services Setup below)

# 3. Database
npx prisma db push

# 4. Run
npm run dev   # → http://localhost:3000
```

---

## Services Setup

### 1. Supabase (database)
1. supabase.com → New project → choose a region
2. Settings → Database → **Connection String** (URI tab)
3. Replace `[YOUR-PASSWORD]` with your DB password
4. Paste as `DATABASE_URL`

### 2. Clerk (auth)
1. clerk.com → Create application → enable Google + Email
2. Dashboard → **API Keys** → copy Publishable Key + Secret Key
3. Dashboard → **Webhooks** → Add endpoint:
   - URL: `https://yourdomain.com/api/auth/webhook`
   - Events: `user.created`, `user.updated`, `user.deleted`
   - Copy **Signing Secret** → `CLERK_WEBHOOK_SECRET`

### 3. Google Gemini (AI — free, primary)
1. aistudio.google.com → sign in with Google account
2. Click **"Get API key"** → **"Create API key in new project"**
3. Copy key → `GEMINI_API_KEY`

### 4. Groq (AI — free, fallback)
1. console.groq.com → sign up
2. **API Keys** → **Create API Key**
3. Copy key → `GROQ_API_KEY`

### 5. Stripe (payments)
1. stripe.com → create account
2. Dashboard → **Developers** → **API keys** → copy both keys
3. Create products:
   - "Memora Pro" → $12/month recurring → copy Price ID → `STRIPE_PRO_PRICE_ID`
   - "Memora Team" → $29/user/month → copy Price ID → `STRIPE_TEAM_PRICE_ID`
4. **Webhooks** → Add endpoint: `https://yourdomain.com/api/billing/webhook`
   - Events: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`

### 6. AWS S3 (file uploads)
1. aws.amazon.com → sign up (free tier, no charge for 12 months)
2. S3 → Create bucket: `memora-uploads` → disable public access
3. Add CORS policy to bucket:
```json
[{
  "AllowedHeaders": ["*"],
  "AllowedMethods": ["GET", "PUT", "POST", "DELETE"],
  "AllowedOrigins": ["https://yourdomain.com"],
  "MaxAgeSeconds": 3000
}]
```
4. IAM → Users → Create user → Attach `AmazonS3FullAccess` → Create access key

### 7. Upstash Redis (rate limiting)
1. upstash.com → Create database → pick region
2. Copy **REST URL** and **REST Token**

### 8. Resend (emails)
1. resend.com → Create account (no card)
2. API Keys → Create API Key → copy to `RESEND_API_KEY`
3. Add and verify your sending domain (or use the default @resend.dev for testing)

---

## Deploy to Vercel

```bash
# Push to GitHub
git init && git add . && git commit -m "Launch Memora"
git remote add origin https://github.com/yourname/memora.git
git push -u origin main
```

1. vercel.com → New Project → Import from GitHub
2. Framework: **Next.js** (auto-detected)
3. Environment Variables → add everything from `.env.local`
4. Set `NEXT_PUBLIC_APP_URL` = your Vercel URL
5. Click **Deploy**

After deploy: update Clerk and Stripe webhook URLs to your live domain.

---

## How the AI works (free tier strategy)

The app uses a **waterfall model rotation** to stay within free limits:

```
Request comes in
    ↓
Try Gemini Flash-Lite  (1,000 req/day free)
    ↓ if rate limited
Try Gemini Flash       (250 req/day free)
    ↓ if rate limited
Try Gemini Pro         (100 req/day free)
    ↓ if rate limited
Try Groq Llama 3.3 70B (free, separate quota)
    ↓ if rate limited
Try Groq Mixtral 8x7B  (free, separate quota)
    ↓ if all exhausted
Return graceful fallback (no crash)
```

At launch with <100 users this covers all usage completely free.
As you grow, you can optionally add a paid tier key later.

---

## File structure

```
memora/
├── app/
│   ├── page.tsx                    # Landing page
│   ├── pricing/                    # Pricing page
│   ├── auth/                       # Clerk auth
│   ├── share/[slug]/               # Public viral cards + OG image
│   └── dashboard/                  # Protected app
│       ├── layout.tsx              # Sidebar + topbar
│       ├── page.tsx                # Main dashboard
│       ├── add/                    # Add item (URL/note/voice/PDF)
│       ├── connections/            # AI connection graph
│       ├── digest/                 # Weekly digests
│       ├── search/                 # Full-text search
│       └── settings/               # Account + billing + export
├── app/api/
│   ├── items/                      # CRUD + async AI processing
│   ├── ai/chat/                    # Q&A from knowledge base
│   ├── ai/connections/             # Connection discovery
│   ├── billing/                    # Stripe checkout/portal/webhook
│   ├── digest/                     # Generate + weekly cron
│   ├── export/                     # JSON + Markdown export
│   ├── search/                     # Full-text search
│   ├── health/                     # Uptime monitoring
│   └── upload/                     # Presigned S3 URLs
├── lib/
│   ├── ai.ts                       # Gemini + Groq (FREE, auto-fallback)
│   ├── email.ts                    # Resend transactional emails
│   ├── ratelimit.ts                # Upstash Redis rate limiting
│   ├── s3.ts                       # AWS S3 file storage
│   ├── stripe.ts                   # Stripe helpers
│   └── utils.ts                    # Utilities
├── components/dashboard/           # All dashboard UI components
├── browser-extension/              # Chrome extension (save any page)
├── prisma/schema.prisma            # Full DB schema
└── .env.example                    # All env vars documented
```

---

## Revenue model

| Plan | Price | What's included |
|---|---|---|
| Free | $0 | 50 items, 10 AI queries/month |
| Pro | $12/month | Unlimited everything, weekly digest |
| Team | $29/user/month | Shared knowledge bases, admin |

**Break-even**: ~4 Pro users covers all hosting (~$0 Vercel + ~$0 Supabase free + $0 AI).
**$1k MRR**: ~84 Pro users.
**$10k MRR**: ~835 Pro users.

---

## Viral growth loop built in

Every saved item can be published as a shareable "Memora card":
`memora.app/share/abc123`

Each card has a "Build your second brain →" CTA. Users share on Twitter/LinkedIn.
Every share = free user acquisition with zero ad spend.
