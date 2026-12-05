# Bloodship
# Team Sanforce
# Nadim Tanvir (BRAC University) and Nusrat Tasnim (University of Asia Pacific)

**Connecting Blood. Connecting Lives.**

Bloodship is an AI-powered emergency blood donation and coordination platform concept developed by **Team Sanforce** for **Aethermind National Innovation Challange 2026**. Target market: Bangladesh. UN SDG 3 (Good Health and Well-being), target 3.8.

> **Disclaimer:** This repository contains a static/frontend-only demonstration prototype. It does not connect to real donors, hospitals, blood banks, or medical databases. All donors, hospitals, requests, statuses and statistics are fictional simulated data. It is not for emergency use and must not be used for real medical decisions.

## Features (all simulated)

- Landing page with how-it-works, user categories, AI matching and SDG 3.8 sections
- Blood request form with validation, success notification and a simulated request
- Donor matching page: simulated map, radius selector (2/5/10/20 km), blood group and availability filters, ranked donor cards, "express interest"
- Dynamic search expansion prompt when few matches are found
- Urgency-based prioritisation note for "Immediate" requests
- Demo dashboard with recent requests, quick actions and simulated demand-by-blood-group chart
- Donor dashboard with availability toggle, accept/decline and simulated history
- Request tracking timeline with a "simulate next stage" button
- About / How it works page

Matching is preliminary: it is a simple scoring rule in the frontend, **not** a real AI model, and not a medical confirmation of compatibility.

## Technology stack

React 18, Vite 6, Tailwind CSS 4, Lucide icons. No backend, database, router library, map API or API keys.

## Getting started

Requires Node.js 18+.

```bash
npm install     # install dependencies
npm run dev     # local dev server (http://localhost:5173)
npm run build   # production build into dist/
npm run preview # preview the production build
```


## AI disclosure

AI tools were used during development: this prototype's code, copy and design were generated with **Claude (Anthropic)** and reviewed by Team Sanforce. No AI model or API is integrated in the application itself. All "AI-assisted" behaviour is a labelled demo simulation.

## License

MIT. See [LICENSE](LICENSE).
