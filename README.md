🎉 Mini Event Manager

A simple client-side event manager built with Next.js (App Router), pnpm workspace (Next-Forge Turbo Template), and Tailwind CSS.

Users can:

Add events with a name and date

View a list of events

Delete events

(Bonus) Persist events to localStorage

(Bonus) Search/filter events

🚀 Setup & Run
# 1. Install dependencies (from repo root)
pnpm install  

# 2. Start dev server
pnpm dev  

📍 App Path

Events page: /events

File: apps/web/app/events/page.tsx

✨ Features

✅ Add events with name + date

✅ Delete events from list

✅ Tailwind CSS styling (clean & mobile friendly)

✅ Client-side only (no DB/API)

✅ Bonus: Persist events in localStorage

✅ Bonus: Search events by name

📂 Project Structure
apps/web/
 ├─ app/
 │   ├─ events/
 │   │   └─ page.tsx      # /events page
 │   ├─ layout.tsx
 │   └─ globals.css
 ├─ components/           # (optional UI components)

📝 Notes / Assumptions

Built on top of Next-Forge Turbo monorepo boilerplate.

State management uses useState. Could be extended with Zustand.

Only client-side persistence (localStorage). No database or API routes.

Mobile-first Tailwind CSS UI.