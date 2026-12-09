# Emergen

**Your people, one tap away.**

Emergen is a calm safety companion for people who live alone, commute late, travel solo, or work odd hours. Keep a small circle of verified close ones, send them your location when something feels wrong, find nearby care, or talk things through with a voice assistant.

> Emergen is not an emergency service. If you are in immediate danger, call your local emergency number.

---

## Table of Contents

- [What It Does](#what-it-does)
- [Design Direction](#design-direction)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Application Flow](#application-flow)
- [API Routes](#api-routes)
- [Database Models](#database-models)
- [Routes and Pages](#routes-and-pages)
- [Scripts](#scripts)
- [Known Limits](#known-limits)
- [License](#license)

---

## What It Does

### A circle of verified close ones

Sign in with GitHub or Google, then verify your own phone number by SMS. Add up to five close ones and confirm each of their numbers before they can receive an alert. Pending and confirmed numbers are shown separately, and removing someone takes a second confirmation.

### One alert action

The dashboard is built around a single alert button. When you use it, Emergen asks for your current location, sends your name and coordinates to your verified close ones by SMS, and reports what is happening: locating, sending, sent, or an error that can be retried.

Location is requested only when you send an alert or open the map. Emergen does not track your location in the background.

### Nearby care

The map shows hospitals, clinics, and pharmacies from OpenStreetMap (Overpass API) and can build driving, cycling, or walking routes through OSRM. The route sheet sits inside the map frame and collapses on small screens so the map stays usable.

### A voice assistant

The voice assistant uses Vapi for a real-time spoken conversation with a live transcript. The microphone is active only during a call. It offers general guidance and is not a doctor, lawyer, or emergency dispatcher.

### Account settings

Update your name and phone number from `/settings`. Changing the phone number sends a new verification code and marks the number unverified until the code is confirmed. Failed SMS sends restore the previous number instead of claiming success.

---

## Design Direction

The interface follows a calm safety field-guide direction rather than a fear-based or SaaS dashboard style:

- **Warm paper and deep ink** — `#F7F2E8` paper, `#142A2F` ink, and a single signal accent, `#D9552B`.
- **Reserved red** — `#B8322A` appears only on the alert action.
- **Editorial type** — Newsreader for display headings and Public Sans for body text and UI.
- **Mobile first** — a fixed five-item bottom tab bar on small screens, 44px tap targets, and layouts checked at 320px, 390px, and desktop widths.
- **Accessible by default** — semantic landmarks, one H1 per page, visible focus states, AA contrast, and `prefers-reduced-motion` support.
- **No inflated claims** — no testimonials, user counts, press logos, or ratings.

---

## Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | Next.js 16 (App Router), React 19 |
| **Language** | TypeScript |
| **Database** | PostgreSQL with Prisma ORM |
| **Auth** | better-auth with GitHub and Google OAuth |
| **SMS** | Twilio |
| **Voice** | Vapi Web SDK |
| **Maps** | Leaflet, react-leaflet, leaflet-routing-machine |
| **Places and routes** | OpenStreetMap Overpass API, OSRM |
| **State** | Zustand |
| **Styling** | Hand-written CSS design system; Tailwind CSS 4 base layer |
| **Icons** | Lucide React |

---

## Project Structure

```text
Emergen/
├── app/
│   ├── api/
│   │   ├── auth/[...all]/          # Better Auth catch-all
│   │   ├── send-alert/             # SMS alert to verified close ones
│   │   ├── send-sms/               # User phone OTP
│   │   ├── send-sms-closeOne/      # Close-one OTP
│   │   ├── update-user/            # Name and phone updates
│   │   ├── verify-closeOne/         # Close-one verification
│   │   └── verify-user/            # User phone verification
│   ├── assistant/                  # Voice assistant and transcript
│   ├── contacts/                   # Circle management and verification
│   │   └── verify-user/
│   ├── dashboard/                  # Circle readiness and alert action
│   ├── map/                        # Map, nearby services, routing
│   │   ├── _components/
│   │   └── _lib/
│   ├── notification/               # Honest empty state
│   ├── settings/                   # Account details and phone verification
│   ├── sign-in/
│   ├── terms&condition/
│   ├── layout.tsx
│   ├── not-found.tsx
│   └── page.tsx                    # Landing page
├── components/
│   ├── emergen/                    # Shared shells, navigation, fonts, alert UI
│   ├── contact/                    # Phone verification and close-one manager
│   ├── dashboard/
│   ├── legal/
│   ├── notification/
│   ├── settings/
│   └── smsButton.tsx
├── lib/
│   ├── action/                     # Auth, OTP, profile, and map helpers
│   ├── auth.ts                     # Better Auth configuration
│   ├── prisma.ts
│   ├── twilio.ts
│   ├── vapi.ts
│   └── utils.ts
├── store/                          # Zustand stores
├── prisma/
│   └── schema.prisma
├── public/
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- Node.js 20.9 or newer
- PostgreSQL (local or hosted, such as Neon)
- Twilio account with an SMS-capable number
- Vapi account and assistant ID
- GitHub and Google OAuth apps

For OAuth, point the callback URLs at:

```text
http://localhost:3000/api/auth/callback/github
http://localhost:3000/api/auth/callback/google
```

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Johnihb/Emergen.git
   cd Emergen
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create your environment file from the sample and fill it in:

   ```bash
   cp .sample.env .env
   ```

   On Windows PowerShell:

   ```powershell
   Copy-Item .sample.env .env
   ```

4. Create the database schema:

   ```bash
   npx prisma db push
   npx prisma generate
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

---

## Environment Variables

Create a `.env` file in the project root:

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `BETTER_AUTH_SECRET` | Secret used to sign sessions and verification data |
| `BETTER_AUTH_URL` | Public base URL, e.g. `http://localhost:3000` |
| `GITHUB_CLIENT_ID` | GitHub OAuth app client ID |
| `GITHUB_CLIENT_SECRET` | GitHub OAuth app client secret |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret |
| `TWILIO_ACCOUNT_SID` | Twilio account SID |
| `TWILIO_AUTH_TOKEN` | Twilio auth token |
| `TWILIO_PHONE_NUMBER` | Twilio number used to send SMS |
| `NEXT_PUBLIC_VAPI_PUBLIC_KEY` | Vapi public key |
| `NEXT_PUBLIC_VAPI_ASSISTANT_ID` | Vapi assistant ID |
| `NEXT_PUBLIC_OSRM_SERVICE_URL` | Optional custom OSRM endpoint; defaults to the public OSRM service |
| `USER_AGENT_EMAIL` | Contact email included in Overpass API requests |

---

## Application Flow

1. **Landing** — Explains the one-tap alert, the circle, and where Emergen stops. Signed-in users can continue to the dashboard.
2. **Authentication** — GitHub or Google sign-in through better-auth.
3. **Phone verification** — Confirm the account phone number with a six-digit SMS code.
4. **Circle setup** — Add up to five close ones; each number must be confirmed by SMS before it receives alerts.
5. **Dashboard** — Shows circle readiness and the single alert action.
6. **Alert** — Requests the current location, texts verified close ones your name and coordinates, and reports the result.
7. **Map** — Loads nearby hospitals, clinics, and pharmacies from OpenStreetMap and routes to a selected place.
8. **Assistant** — Starts a Vapi voice call with a live transcript; the microphone runs only during the call.
9. **Settings** — Updates the visible name and phone number; changing the phone starts a new verification step.
10. **Public pages** — Sign-in, terms, and the 404 page remain readable without JavaScript.

---

## API Routes

| Route | Method | Description |
|-------|--------|-------------|
| `/api/auth/[...all]` | * | Better Auth sessions, OAuth callbacks, and verification |
| `/api/send-sms` | POST | Send an OTP to the signed-in user's phone |
| `/api/verify-user` | POST | Confirm the signed-in user's phone code |
| `/api/send-sms-closeOne` | POST | Send an OTP to a close one |
| `/api/verify-closeOne` | POST | Confirm a close one's code |
| `/api/send-alert` | POST | Send name and coordinates to every verified close one |
| `/api/update-user` | PATCH | Update name or phone; a phone change sends a new OTP |

All routes except the auth catch-all require a valid session.

---

## Database Models

### User

- `id`, `name`, `email`, `emailVerified`, `image`
- `isVerified`, `phoneNumber`, `verificationCode`, `verificationCodesExpiresAt`
- Relations: `sessions`, `accounts`, `closeOnePhoneNumbers`
- `createdAt`, `updatedAt`

### CloseOne

- `id`, `name`, `phoneNumber`, `isVerified`, `verificationCode`
- `userId` with cascade delete
- Unique on `(userId, phoneNumber)`
- `createdAt`, `updatedAt`

The five-close-one limit is enforced in the API and the interface, not by the database.

### Session, Account, Verification

Managed by better-auth for sessions, OAuth accounts, and verification records.

---

## Routes and Pages

| Route | Access | Description |
|-------|--------|-------------|
| `/` | Public | Landing page |
| `/sign-in` | Public | GitHub or Google sign-in |
| `/terms&condition` | Public | Terms in plain language |
| `/dashboard` | Signed in | Circle readiness and alert action |
| `/map` | Signed in | Nearby care and routes |
| `/contacts` | Signed in | Manage the circle and verify numbers |
| `/contacts/verify-user` | Signed in | Enter the account phone code |
| `/assistant` | Signed in | Voice call and transcript |
| `/settings` | Signed in | Name, phone, and verification |
| `/notification` | Signed in | In-app notifications empty state |
| Any unmatched path | Public | Custom 404 page |

Protected routes redirect to `/` when there is no session.

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Run the production build |
| `npm run lint` | Run ESLint |

---

## Known Limits

- Alerts depend on device location, mobile network, and SMS delivery. They can be delayed or fail.
- Emergen does not track location in the background.
- In-app notifications are not implemented yet; `/notification` is intentionally an empty state.
- A circle can hold at most five verified close ones.
- The voice assistant gives general guidance only and is not a substitute for emergency services or professional advice.
- A full ESLint run currently reports pre-existing `any` types and unused variables in some older API and `lib` files. Type checking and the production build pass.

---

## License

This project is private. All rights reserved.
