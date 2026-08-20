<p align="center">
  <img src="public/brand/enerverse-logo.png" alt="EnerVerse" width="320" />
</p>

<h1 align="center">EnerVerse</h1>

<p align="center">
  <strong>Powering people. Protecting planet.</strong><br/>
  A smart-park platform connecting renewable-energy infrastructure, participant engagement, and an operator-facing digital twin.
</p>

<p align="center">
  <a href="https://enerverse-eight.vercel.app">Live Demo</a>
  ·
  <a href="#getting-started">Getting Started</a>
  ·
  <a href="#android-app">Android App</a>
  ·
  <a href="#copyright-and-source-availability">Source Availability</a>
</p>

---

## Overview

EnerVerse is a prototype smart-park ecosystem built around three environmental inputs:

- **Human movement** through the Smart Tile pathway
- **Sunlight** through the solar infrastructure concept
- **Urban wind** through the tested wind-turbine hardware and park-deployment concept

The application combines these systems into a single experience with two clearly separated user roles:

| Role            | Experience                                                                    |
| --------------- | ----------------------------------------------------------------------------- |
| **Participant** | Green Walk, Wallet, Rewards, Profile                                          |
| **Operator**    | Smart Park Home, Smart Tile, Solar, Wind, Unified Energy Flow, Command Centre |

EnerVerse deliberately separates **prototype evidence, simulation, calculated states, and future live telemetry** rather than presenting estimated values as measured hardware performance.

## Core Features

### Participant experience

- Google-authenticated participant access
- Green Walk activity experience
- Android physical step-sensor integration
- Smart Park foreground location verification
- Park-eligible step counting
- Account-scoped Wallet, Rewards, and Profile experience
- Strict separation from operator-only routes

### Operator experience

- Master Smart Park overview
- Smart Tile interactive engineering experience
- Solar system concept and simulation
- Wind system concept and prototype evidence
- Unified energy-flow visualization
- Command Centre / demo digital twin
- Server-side operator role enforcement

### Android verification

The current Android prototype verifies a park-eligible step only when:

```text
Real Android step
        +
Fresh foreground location
        +
Location accuracy threshold passed
        +
Device inside configured Smart Park
        =
Eligible Park Step
```

Smart Path / tile-zone proximity is treated as a separate verification layer and is not falsely inferred from GPS alone.

## Architecture

```text
                         ENERVERSE
                             │
                          Gateway
                             │
                    Google / Email Auth
                             │
                   Server-side Role Check
                       ┌─────┴─────┐
                       │           │
                Participant     Operator
                       │           │
          ┌────────────┘           └─────────────────┐
          │                                          │
       Green Walk                                Smart Park
          │                                          │
   Physical Steps                           ┌─────────┼─────────┐
          │                                 │         │         │
   Smart Park Check                      Tile       Solar      Wind
          │                                 └─────────┼─────────┘
   Eligible Steps                                   │
          │                                  Unified Energy Flow
   Wallet / Rewards                                 │
                                             Command Centre
```

## Technology Stack

| Layer               | Technology            |
| ------------------- | --------------------- |
| Web framework       | Next.js 16            |
| UI                  | React 19 + TypeScript |
| Authentication      | Supabase Auth         |
| Session / SSR auth  | `@supabase/ssr`       |
| Animation           | GSAP + ScrollTrigger  |
| 3D / visual systems | Three.js              |
| Icons               | Lucide React          |
| Android shell       | Capacitor 8           |
| Native Android      | Java                  |
| Hosting             | Vercel                |

## Project Structure

```text
enerverse/
├── android/                    # Capacitor Android project and native bridge
├── public/                     # Brand and visual assets
├── scripts/                    # Native setup / development scripts
├── src/
│   ├── app/                    # Next.js routes
│   ├── components/             # Shared UI and system experiences
│   └── lib/                    # Auth, Supabase, role and mobile helpers
├── capacitor.config.ts
├── next.config.ts
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 20+ recommended
- npm
- A Supabase project
- Android Studio + JDK 21 for Android builds

### Install

```bash
git clone https://github.com/SARVESH2838/enerverse.git
cd enerverse
npm install
```

### Environment variables

Create `.env.local` in the repository root.

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=

ENERVERSE_OPERATOR_EMAILS=

ENERVERSE_SMART_PARK_NAME=
ENERVERSE_SMART_PARK_LAT=
ENERVERSE_SMART_PARK_LNG=
ENERVERSE_SMART_PARK_RADIUS_M=60
ENERVERSE_SMART_PARK_MAX_ACCURACY_M=35
```

Never commit `.env.local`, signing keys, passwords, or production secrets.

### Run locally

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### Production build

```bash
npm run build
npm start
```

## Authentication and Roles

EnerVerse uses Supabase authentication and resolves access on the server.

### Participant

Authenticated users who are not configured as operators are routed to the participant experience.

```text
/walk
/wallet
/rewards
/profile
```

### Operator

Authorized operator accounts are resolved from trusted server-side role information / the configured operator allow-list.

```text
/home
/tile
/solar
/wind
/flow
/command
```

Do not expose operator authorization through a client-side role selector.

## Android App

The Android application uses Capacitor with package ID:

```text
com.enerverse.app
```

### Sync and open Android

```bash
npx cap sync android
npx cap open android
```

### Native capabilities

- Android step detector with step-counter fallback
- `ACTIVITY_RECOGNITION` runtime permission
- Foreground coarse/fine location permissions
- Smart Park location verification
- Native → web event bridge
- Custom authentication deep-link handling

Mobile auth callback:

```text
com.enerverse.app://auth/callback
```

### Current demo architecture

The hackathon/MVP Android shell loads the deployed EnerVerse web application through Capacitor `server.url`.

This is suitable for the current controlled demo and testing workflow. A production Play Store architecture should be reviewed separately before public-store distribution.

## Data Provenance

EnerVerse uses explicit provenance language throughout the product:

- **LIVE HARDWARE** — reserved for genuinely connected hardware telemetry
- **BENCH TEST** — measured/tested prototype hardware
- **CALCULATED** — engineering calculation
- **SIMULATION** — application-generated simulation
- **CONCEPT** — proposed deployment or architecture
- **TARGET / R&D** — development objective, not achieved performance

No simulated value should be presented as a live physical measurement.

## Development Principles

- Preserve strict participant/operator boundaries.
- Never equate phone step count directly with generated watt-hours without hardware calibration and attribution.
- GPS verifies presence within the Smart Park, not exact Smart Tile contact.
- Keep prototype, calculated, simulated, and measured values visibly distinct.
- Keep secrets, keystores, `.env.local`, and generated release artifacts out of Git.

## Roadmap

- Smart Path proximity verification using BLE / local infrastructure
- Hardware-calibrated step-to-energy attribution
- Live renewable-source telemetry
- Production-ready energy storage / load monitoring
- Expanded operator alerts and historical analytics
- Play Store-ready Android packaging architecture

## Contributing

Contributions should:

1. preserve the existing role and authentication model;
2. avoid fabricated telemetry or unsupported engineering claims;
3. include responsive behavior for desktop and mobile;
4. pass the production build before submission.

```bash
npm run build
```

For substantial changes, create a focused branch and keep commits scoped to one feature or fix.

## Copyright and Source Availability

Copyright © 2026 SARVESH2838. All rights reserved.

This repository is publicly accessible for portfolio review, educational evaluation,
project demonstration, and technical assessment.

No permission is granted to reproduce, redistribute, sublicense, sell, commercially use,
or incorporate substantial portions of this source code into another product without
prior written permission from the copyright holder.

EnerVerse branding, logos, visual assets, engineering renders, hardware concepts,
prototype designs, and associated intellectual property are also reserved.

## Disclaimer

EnerVerse is an engineering prototype and demonstration platform. Simulation, concept, calculated, and R&D-target information must not be interpreted as certified field performance, utility-grade telemetry, or commercial product certification.
