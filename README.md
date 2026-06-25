# Issuer Pulse

An issuer accountability system for Wefunder's Investor Success team — built as a portfolio piece.

After companies raise on Wefunder, many go silent. There's no system to track that, nudge them, or give investors transparency. Issuer Pulse is that system.

## Three views

- **Command Center** — every post-raise company, scored by silence (Healthy / Warning / Critical / Dark), with sort, search, and sector filters.
- **Nudge Engine** — per-company detail with full communication timeline and a 3-stage outreach workflow (90 / 180 / 365 days). Templates are pre-filled with the company's investor count and amount raised. "Mark as Sent" logs and updates the timeline.
- **Investor Preview** — a mock portfolio view showing the communication health badge investors would see, plus a side-by-side comparison of how Fini's AI support would answer a "where's my update?" question, before and after.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Deployable to Vercel or Netlify with no configuration — pure Vite + React SPA.

## Stack

React 18, Vite, Tailwind CSS, Lucide icons, Recharts.

## Data

All sample data is in [`src/data.js`](src/data.js). Real Wefunder company names with verified raise amounts and investor counts; the "last update" dates reflect the most recent visible public update on each company's profile. Nudge data is simulated — no such system exists yet, which is the point.
