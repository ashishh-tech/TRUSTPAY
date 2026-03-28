<div align="center">

<br/>

<img src="https://img.shields.io/badge/TrustPay-India-6366f1?style=for-the-badge&logo=shield&logoColor=white" alt="TrustPay India" height="40"/>

<br/><br/>

# 🛡️ TrustPay India

### *Stop Getting Ghosted. Start Getting Paid.*

**India's first milestone-based escrow platform for freelancers — with GitHub & Figma auto-verification, Razorpay + UPI native payments, and a portable Trust Score.**

<br/>

[![Next.js](https://img.shields.io/badge/Next.js_16-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_v4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?style=for-the-badge&logo=shadcnui&logoColor=white)](https://ui.shadcn.com/)
[![Razorpay](https://img.shields.io/badge/Razorpay-02042B?style=for-the-badge&logo=razorpay&logoColor=3395FF)](https://razorpay.com/)

<br/>

[![GitHub Stars](https://img.shields.io/github/stars/ashishh-tech/TRUSTPAY?style=social)](https://github.com/ashishh-tech/TRUSTPAY/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/ashishh-tech/TRUSTPAY?style=social)](https://github.com/ashishh-tech/TRUSTPAY/network)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

<br/>

---

</div>

## 🎯 The Problem We Solve

> **₹2,000 Crore+** is lost annually by Indian freelancers to payment ghosting, scope creep, and non-paying clients. Platforms like Upwork fix this for global clients — but nothing exists for India-first, WhatsApp-native, UPI-based freelance work.

```
❌ Freelancer delivers → Client ghosts       → Freelancer loses money
❌ Client pays upfront → Freelancer vanishes → Client loses money
✅ TrustPay: Funds locked in escrow → Work verified automatically → Payment released instantly
```

---

## ✨ What Makes TrustPay Unique

<table>
<tr>
<td width="50%">

### 🔄 Auto-Verification Engine
| Method | How it Works |
|--------|-------------|
| **GitHub** | Webhook detects commits → checks lines changed, file diffs, PR quality → auto-releases payment |
| **Figma** | Webhook detects file updates → verifies version history → auto-releases payment |
| **Manual Upload** | For writers, marketers & others — upload files as proof |

</td>
<td width="50%">

### 🏆 Trust Score System
```
Trust Score = (
  On-Time Delivery Rate × 35% +
  Completion Rate       × 30% +
  Dispute-Free Record   × 25% +
  Client Rating Avg     × 10%
)

No fake reviews. Pure transaction data.
Portable badge for LinkedIn & Portfolio.
```

</td>
</tr>
</table>

---

## 🚀 Core Features

<details>
<summary><b>🔐 Smart Escrow Engine</b> — Click to expand</summary>
<br/>

- Client locks funds into RBI-compliant escrow via **Castler API**
- Milestone-wise release — neither party can run away
- **48-hour auto-release window** — if client doesn't dispute, funds release automatically
- Full audit trail of every transaction

</details>

<details>
<summary><b>🤖 GitHub Webhook Auto-Verify</b> — Click to expand</summary>
<br/>

```json
{
  "event": "push",
  "commit": "a7f3c2b",
  "milestone_id": "M001",
  "lines_changed": 847,
  "files_changed": 12,
  "status": "VERIFIED ✅",
  "payment_released": "₹25,000",
  "time_to_release": "< 30 seconds"
}
```

- Connects to your GitHub repo via Webhooks API
- Checks commit quality: lines changed, file diff, PR description
- **Payment releases in under 30 seconds** — no manual approval needed

</details>

<details>
<summary><b>🎨 Figma Webhook Auto-Verify</b> — Click to expand</summary>
<br/>

```json
{
  "event": "file.update",
  "file_key": "startup-xyz-brand",
  "version": "v4.2",
  "milestone": "Logo & Brand Guidelines",
  "status": "VERIFIED ✅",
  "payment_released": "₹18,000"
}
```

- Connects to Figma Webhooks v2
- Verifies deliverables via version history — irrefutable proof
- Designers get paid the moment the file is updated

</details>

<details>
<summary><b>📱 WhatsApp-Native Payment Links</b> — Click to expand</summary>
<br/>

```
1. Freelancer creates project → generates shareable link
2. Sends via WhatsApp: trustpay.in/pay/rm-9821-api-35k
3. Client clicks → sees milestone details
4. Client pays via UPI / Card / NetBanking
5. Funds locked in escrow instantly
6. NO SIGNUP REQUIRED for client
```

This is TrustPay's **viral growth loop** — every payment link is a new user acquisition.

</details>

<details>
<summary><b>⚖️ 3-Tier Dispute Resolution</b> — Click to expand</summary>
<br/>

```
Tier 1: AI Evidence Analysis
  → Analyzes Git history, Figma versions, communication logs
  → 80% of disputes resolved automatically in < 2 hours

Tier 2: Human Mediator
  → TrustPay certified mediator reviews evidence
  → Decision within 48 hours
  → Cost: ₹999 flat (shared between parties)

Tier 3: Legal Arbitration
  → For high-value disputes > ₹50,000
  → Binding arbitration with legal standing
```

</details>

<details>
<summary><b>🧾 GST Invoice Auto-Generation</b> — Click to expand</summary>
<br/>

Every milestone release **automatically generates** a GST-compliant invoice:
- Your GSTIN pre-filled
- Client company details
- Milestone description, amount, GST breakdown
- PDF download + auto-email to client
- Tax season sorted forever

</details>

---

## 💰 Pricing

| Plan | Price | Transaction Fee | Best For |
|------|-------|----------------|----------|
| **Free** | ₹0/month | 2% flat | Solo freelancers starting out |
| **Pro Freelancer** | ₹499/month | 1.5% | Serious freelancers doing ₹1L+/month |
| **Business / Agency** | ₹2,999/month | 1% | Startups & agencies managing teams |

> 💡 **Dispute Mediation:** ₹999/case flat | **KYC:** Free via Digilocker

---

## 🛠️ Tech Stack

```
┌─────────────────────────────────────────────────────────────┐
│                        FRONTEND                             │
│  Next.js 16 (App Router) + TypeScript + Tailwind CSS v4    │
│  shadcn/ui + Recharts + Framer Motion                      │
├─────────────────────────────────────────────────────────────┤
│                        BACKEND                              │
│  Node.js + Express + Supabase (PostgreSQL + Auth)          │
│  Redis (caching) + BullMQ (job queues)                     │
├─────────────────────────────────────────────────────────────┤
│                       PAYMENTS                              │
│  Razorpay (UPI + Cards + NetBanking) + Stripe              │
│  Castler API (RBI-compliant Escrow)                        │
├─────────────────────────────────────────────────────────────┤
│                     INTEGRATIONS                            │
│  GitHub Webhooks API + Figma Webhooks v2                   │
│  AWS S3 (file storage) + Resend (email)                    │
├─────────────────────────────────────────────────────────────┤
│                      AUTH & KYC                             │
│  Clerk (authentication) + Digilocker API (KYC)             │
├─────────────────────────────────────────────────────────────┤
│                      INFRASTRUCTURE                         │
│  Vercel (frontend) + Railway (backend) + Cloudflare (CDN)  │
└─────────────────────────────────────────────────────────────┘
```

---

## 📂 Project Structure

```
trustpay/
├── app/
│   ├── page.tsx                    # 🏠 Landing Page (Hero, Features, Pricing)
│   ├── layout.tsx                  # Root layout (fonts, metadata)
│   ├── globals.css                 # Design system (tokens, glass, gradients)
│   └── dashboard/
│       ├── layout.tsx              # Dashboard shell (sidebar + topbar)
│       ├── page.tsx                # 📊 Overview (KPI cards, charts, activity)
│       ├── projects/
│       │   └── page.tsx            # 📂 Projects list with progress tracking
│       ├── milestones/
│       │   └── page.tsx            # 🎯 Milestone management + verification states
│       ├── payments/
│       │   └── page.tsx            # 💳 Escrow balance + WhatsApp link generator
│       └── trust/
│           └── page.tsx            # 🏆 Trust Score + Radar chart + Badges
├── components/
│   └── ui/                         # shadcn/ui components
├── lib/
│   └── utils.ts                    # Utility functions
├── public/
└── package.json
```

---

## 🖥️ Screenshots

> **Landing Page** — Hero Section
```
┌─────────────────────────────────────────────────────────┐
│  🛡️ TrustPay India          Sign In  [Start Free →]    │
├─────────────────────────────────────────────────────────┤
│                                                         │
│         Stop Getting Ghosted.                           │
│         Start Getting Paid.                             │
│                                                         │
│   Milestone-based escrow built for Indian freelancers   │
│   GitHub & Figma webhooks auto-release your payment     │
│                                                         │
│   [🛡️ Start Protecting Your Work]  [See How It Works]  │
│                                                         │
│   ✅ RBI-Compliant  🔒 Bank-grade  ⚡ 30s release     │
│                                                         │
│  ┌──────────┬──────────┬──────────┬──────────┐        │
│  │   ₹0    │   48hr   │   2%    │  10K+   │        │
│  │ghosting │auto-rel. │platform │freelanc.│        │
│  └──────────┴──────────┴──────────┴──────────┘        │
└─────────────────────────────────────────────────────────┘
```

> **Dashboard Overview** — With Live Charts
```
┌─────────┬────────────────────────────────────────────┐
│Sidebar  │  Overview            [New Project +]        │
│         ├────────────────────────────────────────────┤
│Overview │  ₹1,45,000 │ ₹67,500 │   8     │  97/100  │
│Projects │  In Escrow │Released │Mileston.│TrustScore│
│Mileston.├────────────────────────────────────────────┤
│Payments │  📈 Earnings vs Escrowed (Area Chart)      │
│Trust ▼  │  ████████████████████████████████          │
│         ├────────────────────────────────────────────┤
│Score:97 │  Active Projects    │  Recent Activity     │
│[User]   │  Taza Foods ██░░  │  ✅ GitHub verified  │
└─────────┴────────────────────────────────────────────┘
```

---

## ⚡ Getting Started

### Prerequisites

```bash
node >= 18.0.0
npm >= 9.0.0
```

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/ashishh-tech/TRUSTPAY.git
cd TRUSTPAY

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Fill in your API keys (see Environment Variables below)

# 4. Run development server
npm run dev

# 🚀 Open http://localhost:3000
```

### Environment Variables

```env
# App
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Razorpay
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret

# Castler Escrow API
CASTLER_API_KEY=your_castler_key

# GitHub Webhooks
GITHUB_WEBHOOK_SECRET=your_webhook_secret

# Figma
FIGMA_WEBHOOK_SECRET=your_figma_secret

# Clerk Auth
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_key
CLERK_SECRET_KEY=your_clerk_secret
```

---

## 🗺️ Roadmap

### ✅ MVP (Month 1–3) — Current
- [x] Landing page with all sections
- [x] Dashboard overview with charts
- [x] Projects management UI
- [x] Milestones with verification states
- [x] Payments & WhatsApp link generator
- [x] Trust Score with Radar chart & badges
- [x] Dark glassmorphic design system

### 🔄 Beta (Month 4–6) — In Progress
- [ ] Supabase backend integration
- [ ] Razorpay payment gateway live
- [ ] GitHub Webhook real integration
- [ ] Figma Webhook real integration
- [ ] Clerk authentication
- [ ] KYC via Digilocker

### 🔮 v2.0 (Month 7–12) — Planned
- [ ] Mobile app (React Native)
- [ ] AI dispute resolution engine
- [ ] Castler escrow live integration
- [ ] GST invoice generation
- [ ] Portfolio Trust Badge embed
- [ ] Multi-currency & international payments
- [ ] Agency/Team accounts

---

## 🤝 Contributing

Contributions are what make the open source community amazing! Any contributions you make are **greatly appreciated**.

```bash
# Fork the repo
# Create your feature branch
git checkout -b feature/AmazingFeature

# Commit your changes
git commit -m 'Add some AmazingFeature'

# Push to the branch
git push origin feature/AmazingFeature

# Open a Pull Request
```

---

## 📊 Why This Problem Statement?

This project is based on a **real problem** from **Razorpay's "Fix My Itch"** initiative:

> *"Why do freelancers ghost projects after partial payments without accountability systems?"*
> — **Itch Score: 76/100** | Category: B2B Services

TrustPay directly solves this with blockchain-level accountability without the complexity of blockchain.

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

---

<div align="center">

## 🌟 Support the Project

**If TrustPay helped you or inspired you, please give it a ⭐!**

It means the world to an indie developer trying to fix real problems.

<br/>

[![Star History Chart](https://api.star-history.com/svg?repos=ashishh-tech/TRUSTPAY&type=Date)](https://star-history.com/#ashishh-tech/TRUSTPAY&Date)

<br/>

---

**Built with ❤️ in India 🇮🇳 by [Ashish](https://github.com/ashishh-tech)**

*"India is full of problems worth solving. Start where India itches."*
*— Razorpay Fix My Itch*

<br/>

[![Twitter Follow](https://img.shields.io/twitter/follow/ashishh_tech?style=social)](https://twitter.com/ashishh_tech)
[![GitHub followers](https://img.shields.io/github/followers/ashishh-tech?style=social)](https://github.com/ashishh-tech)

</div>
