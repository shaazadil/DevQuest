# DEVQUEST

**The Duolingo for Developers.**

A premium gamified learning platform built with React and Tailwind CSS. Complete quests, earn XP, unlock achievements, and level up your coding skills.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Features

- **Landing Page** — Hero, features, stats, testimonials, FAQ
- **Dashboard** — XP bar, streaks, daily goals, heatmap, activity feed
- **Quests** — Start and complete coding challenges with XP rewards
- **Roadmaps** — Structured learning paths with milestone tracking
- **Skill Tree** — RPG-inspired unlockable skill nodes
- **Achievements** — Unlock badges with confetti celebrations
- **Profile** — Editable profile with XP ring and statistics
- **Leaderboard** — Podium display with global rankings
- **Settings** — Accent colors, export/import/reset progress

## Tech Stack

- React 18 (hooks only)
- Tailwind CSS 3
- Vite
- localStorage for persistence

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run server` | Start backend API server |
| `npm run seed` | Seed the database with demo users |

## Backend Setup

The backend API is located in the `server/` folder and uses PostgreSQL for persistence.

1. Create a `.env` file in the project root with the following values:

```env
DATABASE_URL=postgres://user:password@localhost:5432/devquest
DATABASE_SSL=false
JWT_SECRET=your-secret
CLIENT_URL=http://localhost:5173
```

2. Install dependencies:

```bash
npm install
```

3. Start the API server:

```bash
npm run server
```

4. Optionally seed demo users:

```bash
npm run seed
```

## Data Persistence

All progress is saved automatically to `localStorage`. Use Settings to export/import your data as JSON.
