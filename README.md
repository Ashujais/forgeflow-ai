# ForgeFlow AI

## Overview

ForgeFlow AI is a polished fictional product landing page for an AI-powered product workspace. The experience positions the product as a focused place to turn a rough concept into a plan, technical tasks, documentation, and an execution workflow.

## Features

- Responsive Product Hunt-style landing page, designed for mobile and desktop.
- Premium mock ForgeFlow workspace with projects, milestones, task cards, and planner state.
- Interactive, explicitly simulated AI planner demo.
- Working mobile navigation, keyboard-accessible controls, visible focus states, and reduced-motion support.
- Subtle entrance, reveal, hover, and product-progress motion.
- Konami-code Easter egg: `↑ ↑ ↓ ↓ ← → ← → B A`.
- Honest copy with no fabricated testimonials, customer claims, logos, or user counts.

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS

## Running Locally

```bash
npm install
npm run dev
```

Vite will print the local URL after the dev server starts.

## Build

```bash
npm run build
```

## Deployment

The project can be deployed to Vercel with the following settings:

- Framework preset: `Vite`
- Build command: `npm run build`
- Output directory: `dist`

Import the repository into Vercel, keep the defaults above, and deploy. No environment variables are required.

## Design Decisions

The design uses a cool, quiet canvas with deep ink typography and a single violet accent so the interface feels technical and intentional without relying on gradients, glass effects, or invented social proof. The workspace mockup is part of the opening impression to make the product legible immediately. The rest of the page alternates calm light surfaces with one high-contrast workflow section to preserve hierarchy.

## AI Usage

AI tools were used during development for initial component scaffolding, layout exploration, code suggestions, and debugging assistance. The implementation was reviewed and modified manually, including responsive behavior, interaction copy, visual restraint, accessibility basics, and the honesty checks around product claims.
