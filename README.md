# Brutalist Dashboard

A brutalist cyberpunk creative platform dashboard built with Next.js, featuring neon green theming, sharp edges, and animated UI.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **UI:** Radix UI primitives + Tailwind CSS + shadcn/ui components
- **Animations:** Framer Motion
- **Charts:** Recharts
- **Fonts:** Space Grotesk / JetBrains Mono
- **Language:** TypeScript

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
app/
  layout.tsx          # Root layout with fonts and dark mode
  page.tsx            # Entry point, renders the main dashboard
  globals.css         # Cyberpunk theme tokens and utility classes
components/
  creative.tsx        # Main dashboard component (sidebar, tabs, cards, charts)
  theme-provider.tsx  # next-themes provider
  ui/                 # shadcn/ui component library
lib/
  utils.ts            # Tailwind merge utility
```

## Design System

The theme is defined entirely through CSS custom properties in `globals.css`:

- **Primary/Accent:** Neon green (`hsl(120, 100%, 50%)`)
- **Background:** Near-black surfaces (`4%` lightness)
- **Border radius:** `0rem` (brutalist, no rounding)
- **Custom utilities:** `neon-glow`, `neon-text`, `cyber-border`, `cyber-grid`, `scanline`

## Features

- Collapsible sidebar with icon-only mode
- Tabbed workspace (All Apps, Recent, Creative, Dev, Analytics)
- App cards with status indicators and progress bars
- Activity feed, team members, and storage stats
- Quick actions panel and notification system
- Fully animated with Framer Motion transitions
