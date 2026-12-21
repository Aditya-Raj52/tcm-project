# Warmth & Balance — TCM Companion (Phases 1–3 MVP)

A warm, chat-based Traditional Chinese Medicine (TCM) companion built with **Next.js (App Router, TypeScript, Tailwind CSS)** and the **Anthropic Claude API**.

## What's Included

- **Phase 1 — The "Brain"**
  - System prompt with warm tone, Four Examinations follow-up flow, and strict JSON output: [`src/lib/tcm/system-prompt.ts`](src/lib/tcm/system-prompt.ts)
  - Hard deterministic safety net (urgent red flags & pregnancy/medication cautions): [`src/lib/tcm/safety.ts`](src/lib/tcm/safety.ts)
  - Modular TCM knowledge base ready for her book: [`src/lib/tcm/knowledge.ts`](src/lib/tcm/knowledge.ts)
  - 12 test conversations to validate the brain: [`docs/phase1-test-conversations.md`](docs/phase1-test-conversations.md)
- **Phase 2 — Working Chat App**
  - Secure server-side API route (API key never leaves the backend): [`src/app/api/chat/route.ts`](src/app/api/chat/route.ts)
  - Conversation history sent on each turn so follow-up questions feel natural
  - Built-in **Demo Mode** when `ANTHROPIC_API_KEY` is not set yet, so you can try the full flow right away
- **Phase 3 — Smart & Structured**
  - Guided 3-stage flow: **Gathering clues → Pattern check → Summary card**
  - Warm apothecary UI with tracked symptom chips, disclaimer strip, safety banners, and structured summary card (foods, teas, daily habits, what to ease back on, book concepts, and when to see a doctor)

## Running Locally

1. Copy `.env.example` to `.env.local` and add your Claude API key:
   ```bash
   cp .env.example .env.local
   ```
   (Skip this step if you want to try **Demo mode** first.)
2. Start the dev server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000`.

## Adding Her TCM Book Later

Open [`src/lib/tcm/knowledge.ts`](src/lib/tcm/knowledge.ts) and update `BOOK_SOURCE`:
- `title`: Book title
- `author`: Author name
- `notesReady`: set to `true`
- `customNotes`: Paste key chapters, concepts, pattern tables, or food lists from her book

The system prompt and summary card automatically pull from `BOOK_SOURCE`.

## Deploying (Phase 4 Preview)

Push to GitHub, import into Vercel, add `ANTHROPIC_API_KEY` in Vercel Environment Variables, and deploy.
