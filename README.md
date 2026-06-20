# AI Continuity Inbox

A hackathon-ready clinical workflow demo that turns fragmented patient messages, chart history, and pre-visit signals into a single actionable flow.

## Features

- **Smart Inbox** — Priority-ranked messages with AI rationale, filters, and one-click convert-to-prep
- **Pre-Visit Prep** — Agenda predictor, prep packet, care gaps, and support staff checklist
- **Visit Workspace** — Story ribbon, buried specialist note surfacing, guideline nudges
- **Trust Layer** — Persistent audit rail, sign-off checklist, diff log, and AI event replay

## Demo patients

1. **Maria Santos** (hero) — Diabetes + hypertension, overdue A1c, buried endocrinology note
2. **James Whitfield** — Heart failure, recent admission, pending BNP
3. **Elena Park** — Depression + chronic pain, caregiver concern

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — redirects to `/inbox`.

## Demo script

1. Open inbox → see automatic priority ranking with rationale
2. Click **Convert to prep** on Maria Santos (top urgent item)
3. Review agenda predictor, prep packet, and staff checklist
4. Approve/reject sign-off items in the trust panel (right rail)
5. Enter visit workspace → walk the story ribbon
6. Reveal the hidden endocrinology note and review the ADA guideline nudge
7. Open Audit page → approve/reject items and watch the diff log update

## Tech stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4
- Zustand (state + audit store)
- Deterministic mock data (no live EHR or LLM required)

## Routes

- `/inbox`
- `/patient/:id/prep`
- `/patient/:id/visit`
- `/patient/:id/audit`
