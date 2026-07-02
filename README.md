# JKart — Shop Smart, Shop Fast 🛒

JKart is a full-featured, premium e-commerce platform inspired by the UX design of major e-commerce storefronts. It features a responsive banner carousel, deals count-downs, category tiles, wishlists, dynamic line-item carts, profile managers, order histories with visual progress tracking, and **Google Gemini AI integrations**.

Optimized for **one-click deployment on Vercel** with a built-in transparent JSON file database fallback layer.

---

## 🌟 Key Features

1. **AI Chat Assistant (J-Buddy)**: A floating conversational widget that helps users find products, answers general FAQS, and recommends items by reading current catalog inventory.
2. **AI-Powered NLP Search**: Parse natural queries (e.g. *"laptop under ₹80000"* or *"waterproof shoes"*) using Gemini to extract structured category and price filters.
3. **AI Spec Summaries**: Automatically generates engaging 2-sentence markdown summaries of technical specifications for the product detail page.
4. **Transparent DB Fallback**: If PostgreSQL isn't provisioned or connected, the app transparently shifts query evaluation to a local JSON file (`data/db.json`) inside the workspace, pre-seeded with 40 detailed items.
5. **Modern Responsive Design**: Includes dynamic micro-animations, glassmorphism, responsive navigation drawer, and a light/dark mode system toggle.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16+ (App Router, React 19)
- **Styling**: Tailwind CSS v4
- **State Management**: Zustand (cart and wishlist, persisted to `localStorage`)
- **Database ORM**: Prisma ORM (supports PostgreSQL & transparent JSON File Fallback)
- **Authentication**: NextAuth.js (Credentials Provider with hashed bcrypt passwords)
- **AI Core**: Google Gemini API SDK (`@google/generative-ai`)

---

## 📋 Environment Variables (`.env.local`)

Copy these variables into a `.env.local` file at the root of the project:

```env
# Gemini API Access (Optional: falls back to rule-based parser & templates if blank)
GEMINI_API_KEY=your_gemini_api_key_here

# PostgreSQL URL (Optional: falls back to local data/db.json if blank)
DATABASE_URL=postgresql://user:password@localhost:5432/jkart

# NextAuth Configuration
NEXTAUTH_SECRET=any_random_generated_secret_string_32_chars
NEXTAUTH_URL=http://localhost:3000
```

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Generate Prisma Client Types
```bash
npx prisma generate
```

### 3. Initialize Database (Optional)
If you have a PostgreSQL database configured via `DATABASE_URL`:
```bash
# Apply schema migrations
npx prisma migrate dev --name init

# Seed database with the 40-product catalog
npx prisma db seed
```
*(If no `DATABASE_URL` is configured, the application will automatically create and seed a local JSON file `data/db.json` on the first query!)*

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser.

- **Sandbox Test Login**:
  - Email: `admin@jkart.com`
  - Password: `password123`

---

## 🌩️ Deployment on Vercel

1. **Push your code** to a GitHub/GitLab repository.
2. **Import the repository** in the Vercel Dashboard. Vercel automatically detects Next.js.
3. **Configure Environment Variables** in Vercel under *Project Settings* → *Environment Variables*:
   - `GEMINI_API_KEY` (from Google AI Studio)
   - `NEXTAUTH_SECRET` (generate a secure random key)
   - `NEXTAUTH_URL` (set to your vercel deployment domain, e.g., `https://your-project.vercel.app`)
   - `DATABASE_URL` (optional: provision Vercel Postgres or Neon and add the URL)
4. **Build and Deploy**: If using Vercel Postgres, you can add `npx prisma db push` as a pre-build command, or trust the fallback layer to deploy immediately as a standalone serverless site!
