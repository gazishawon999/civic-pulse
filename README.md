# 🌱 Civic Pulse — Community & Social-Service Events Platform

<p align="center">
  <strong>A full-stack web platform for discovering, hosting, and joining local community and social-service events.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.4-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19.3-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/Express-4.22-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express 4" />
  <img src="https://img.shields.io/badge/MongoDB-6.22-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/DaisyUI-5.8-5A0EF8?style=for-the-badge&logo=daisyui&logoColor=white" alt="DaisyUI 5" />
  <img src="https://img.shields.io/badge/Better_Auth-1.7-111827?style=for-the-badge" alt="Better Auth" />
</p>

**Civic Pulse** connects local organizers and volunteers in a single platform for social-service initiatives—including cleanup drives, tree plantations, food and clothes donations, blood donation camps, health camps, education sessions, and awareness programs.

Anyone can publicly browse, search, and filter upcoming events, while registered users can host and manage their own events, join or leave initiatives, and manage their profiles with full server-side authentication and ownership enforcement.

🌐 **Live Website:** [Add Your Deployed Client URL]  
📦 **GitHub Repository:** [https://github.com/gazishawon999/civic-pulse](https://github.com/gazishawon999/civic-pulse)  
📄 **Project Proposal:** [`docs/Civic-Pulse-project-proposal.pdf`](docs/Civic-Pulse-project-proposal.pdf)

---

## 🎓 Academic Information

| Field                 | Details                                                                              |
| --------------------- | ------------------------------------------------------------------------------------ |
| **Project Title**     | Civic Pulse — Community & Social-Service Events Platform                             |
| **Course**            | Software Engineering Laboratory (`06133230`)                                         |
| **University**        | Eastern University, Dhaka, Bangladesh                                                |
| **Course Instructor** | Nishat Tasnim Shithy, Lecturer, Department of CSE                                    |
| **Repository**        | [github.com/gazishawon999/civic-pulse](https://github.com/gazishawon999/civic-pulse) |

---

## 📌 Table of Contents

- [Project Overview](#-project-overview)
- [Key Features](#-key-features)
- [User Roles and Permission Matrix](#-user-roles-and-permission-matrix)
- [Technology Stack](#-technology-stack)
- [System Architecture](#-system-architecture)
- [Project Structure](#-project-structure)
- [Installation and Setup](#-installation-and-setup)
- [Environment Variables](#-environment-variables)
- [Database Structure](#-database-structure)
- [Security](#-security)
- [Examiner Test Credentials and Evaluation Guide](#-examiner-test-credentials-and-evaluation-guide)
- [Team Members](#-team-members)
- [Future Improvements](#-future-improvements)
- [Acknowledgements](#-acknowledgements)
- [License](#-license)

---

## 🎯 Project Overview

### Problem Statement

Community and social-service initiatives are often announced across disconnected social media groups and informal channels. As a result:

- Volunteers struggle to discover upcoming local events or track the ones they have joined.
- Organizers lack a centralized tool to publish, update, and manage their event listings.
- Public event platforms require identity-aware ownership controls so only legitimate creators can edit or delete their events.

### Solution

Civic Pulse addresses these challenges with a decoupled full-stack architecture:

- **Public Discovery:** Visitors can search by title or location, filter by event type, and sort upcoming events by date without logging in.
- **Identity-Aware Hosting:** Authenticated users can create, update, and delete their own events with live form previews and strict server-side validation.
- **Reliable Participation:** Volunteers can join or leave upcoming events with database-level duplicate-join protection and live participant counts.

### 🌍 Supported Event Types

| Category             | Category          | Category       |
| -------------------- | ----------------- | -------------- |
| 🧹 Cleanup           | 🌳 Plantation     | 🎁 Donation    |
| 🍲 Food Distribution | 🩸 Blood Donation | 🏥 Health Camp |
| 📚 Education         | 📢 Awareness      | ✨ Others      |

---

## ✨ Key Features

- **Modern & Responsive UI:** Built with Tailwind CSS 4 and DaisyUI 5, supporting custom light (`civic`) and dark (`civicdark`) themes persisted in `localStorage`, loading skeletons, contextual empty states, and a custom 404 page.
- **Authentication & Session Management:** Email/password registration and login plus Google social login via **Better Auth**, persistent cookie-cached sessions, safe internal redirects (`safeRedirect`), and protected routes (`PrivateRoute`).
- **Event Discovery:** Public upcoming events feed (`eventDate >= now`), 300 ms debounced search across title/location, exact filtering across all 9 event types, date sorting (`asc`/`desc`), and detailed event pages (`/events/[id]`).
- **Event Management (CRUD):** Create events with a live preview (`EventForm`), manage personally hosted events in `/manage-events`, edit own listings (`/manage-events/[id]`), and delete events with SweetAlert2 confirmation (automatically removing related join records).
- **Event Participation:** One-click join and leave actions, automatic blocking of past events, unique-index duplicate-join prevention (`409 Conflict`), live participant counts, and a personal `/joined-events` list.
- **Profile & UX Feedback:** Update display name and profile photo URL on `/profile` (read-only email, initial-letter avatar fallback), instant `react-hot-toast` notifications, and SweetAlert2 confirmation dialogs.

---

## 👥 User Roles and Permission Matrix

Civic Pulse implements **Guest** and **Registered User** access, with **ownership-based authorization** for event management. A single registered account can act as both a volunteer and an event organizer.

| Action / Capability           | Guest / Visitor | Registered User | Event Owner (`creatorEmail` match) |
| ----------------------------- | :-------------: | :-------------: | :--------------------------------: |
| Browse, search, filter & sort |       ✅        |       ✅        |                 ✅                 |
| View event details            |       ✅        |       ✅        |                 ✅                 |
| Register / Log in             |       ✅        |        —        |                 —                  |
| Create new events             |       ❌        |       ✅        |                 ✅                 |
| Join / Leave upcoming events  |       ❌        |       ✅        |                 ✅                 |
| View joined & hosted events   |       ❌        |       ✅        |                 ✅                 |
| Update own profile            |       ❌        |       ✅        |                 ✅                 |
| Edit / Delete an event        |       ❌        |    Own only     |                 ✅                 |

---

## 🛠️ Technology Stack

### Frontend (`civic-pulse-client`)

| Technology              | Version  | Purpose                                             |
| ----------------------- | -------- | --------------------------------------------------- |
| Next.js (App Router)    | 16.4.6   | Page routing, Better Auth route handler, builds     |
| React & React DOM       | 19.3.0   | Component-based interactive UI                      |
| JavaScript (ES Modules) | —        | Application codebase (no TypeScript)                |
| Tailwind CSS            | 4.3.5    | Utility-first styling (`@tailwindcss/turbopack`)    |
| DaisyUI                 | 5.8.2    | UI component classes and `civic`/`civicdark` themes |
| Better Auth             | 1.7.29   | Email/password auth, Google OAuth, sessions & JWT   |
| MongoDB Node Driver     | 6.22.0   | MongoDB adapter connection for Better Auth          |
| react-hot-toast         | 2.6.1    | Non-blocking toast notifications                    |
| SweetAlert2             | 11.26.26 | Confirmation modals for destructive actions         |
| react-icons             | 5.7.0    | Font Awesome 6 (`fa6`) icon library                 |

### Backend (`civic-pulse-server`)

| Technology          | Version | Purpose                                              |
| ------------------- | ------- | ---------------------------------------------------- |
| Node.js             | LTS     | Runtime environment (`node --watch` in development)  |
| Express.js          | 4.22.3  | REST API routing, JSON parsing, error handling       |
| MongoDB Node Driver | 6.22.0  | Native NoSQL operations & index management (no ODM)  |
| jose                | 5.10.0  | Remote JWKS retrieval and JWT signature verification |
| cors                | 2.8.6   | Credential-aware, origin-restricted CORS             |
| dotenv              | 16.6.1  | Environment variable configuration                   |

### Development Tools

- Git & GitHub (feature-branch workflow) · Visual Studio Code · npm · ESLint · OpenCode · Gemini · Vercel · Render

---

## 🏗️ System Architecture

Civic Pulse uses a **two-application, three-tier architecture** inside a single Git repository. Both `civic-pulse-client` and `civic-pulse-server` are independent npm projects communicating via JSON REST APIs and asymmetric JWKS token verification.

```text
                 ┌──────────────────────────────────┐
                 │          User / Browser          │
                 └────────────────┬─────────────────┘
                                  │
                                  ▼
                 ┌──────────────────────────────────┐
                 │     Next.js 16 Client App        │
                 │   React 19 + Tailwind + DaisyUI  │
                 │  ┌────────────────────────────┐  │
                 │  │  Better Auth (/api/auth/*) │  │
                 │  │   Sessions + JWT + JWKS    │  │
                 │  └──────────────┬─────────────┘  │
                 └────────┬────────┴───────┬────────┘
                          │                │
              Bearer JWT  │                │ Fetch Public JWKS
            HTTP Requests │                │ (/api/auth/jwks)
                          ▼                │
                 ┌─────────────────────────┴────────┐
                 │        Express 4 REST API        │
                 │   CORS + jose verifyJWT + Routes │
                 └────────────────┬─────────────────┘
                                  │
                                  ▼
                 ┌──────────────────────────────────┐
                 │             MongoDB              │
                 │  events | joins | auth tables    │
                 └──────────────────────────────────┘
```

### Authentication Flow

1. **Session Creation:** Better Auth runs inside the Next.js app (`/api/auth/[...all]`) and manages user accounts, session cookies, and Google OAuth.
2. **JWT Acquisition:** For protected API requests, `src/lib/api.js` fetches a signed JWT via `authClient.token()` and sends it in the `Authorization: Bearer <token>` header.
3. **Asymmetric Verification:** Express middleware (`src/middleware/auth.js`) verifies the token using `jose` against `${CLIENT_URL}/api/auth/jwks` and attaches `{ id, email, name, image }` to `req.user`.
4. **Database Execution:** Route handlers enforce ownership and participation strictly from `req.user.email`.

---

## 📂 Project Structure

```text
civic-pulse/
│
├── docs/
│   └── Civic-Pulse-project-proposal.pdf
│
├── civic-pulse-client/                     # Independent Next.js 16 Frontend
│   ├── public/
│   │   ├── logo.svg
│   │   └── gallery/                        # Community gallery images (g1.jpg - g8.jpg)
│   ├── src/
│   │   ├── app/
│   │   │   ├── api/auth/[...all]/route.js  # Better Auth GET/POST handler
│   │   │   ├── create-event/page.js        # Protected create event page
│   │   │   ├── events/
│   │   │   │   ├── page.js                 # Public searchable events list
│   │   │   │   └── [id]/page.js            # Event details + join/leave
│   │   │   ├── joined-events/page.js       # Protected joined events list
│   │   │   ├── login/page.js               # Login page
│   │   │   ├── manage-events/
│   │   │   │   ├── page.js                 # Protected own events table
│   │   │   │   └── [id]/page.js            # Protected edit event page
│   │   │   ├── profile/page.js             # Protected profile update page
│   │   │   ├── register/page.js            # Registration page
│   │   │   ├── globals.css                 # Tailwind 4 + DaisyUI themes
│   │   │   ├── layout.js                   # Root layout, navbar, footer, toaster
│   │   │   ├── not-found.js                # Custom 404 page
│   │   │   └── page.js                     # Landing page
│   │   ├── components/                     # EventCard, EventForm, Hero, Navbar, Skeletons, etc.
│   │   └── lib/                            # api.js, auth.js, auth-client.js, constants.js, validators.js
│   ├── jsconfig.json
│   ├── next.config.mjs
│   └── package.json
│
├── civic-pulse-server/                     # Independent Express 4 REST API
│   ├── src/
│   │   ├── middleware/
│   │   │   └── auth.js                     # verifyJWT via remote JWKS
│   │   ├── routes/
│   │   │   ├── events.js                   # Event CRUD, search, filter, validation
│   │   │   └── joins.js                    # Join/leave, status, joined list
│   │   ├── db.js                           # MongoDB singleton + automatic index creation
│   │   ├── index.js                        # Express app, CORS, routes, global error handler
│   │   └── seed.js                         # Sample upcoming events seeder
│   └── package.json
│
└── README.md
```

---

## 🚀 Installation and Setup

### Prerequisites

- **Node.js** (modern LTS recommended) & **npm**
- **Git**
- **MongoDB** (MongoDB Atlas cluster or local MongoDB instance)
- **Google OAuth Credentials** _(optional — required only for Google Sign-In)_

### Step 1: Clone the Repository

```bash
git clone [https://github.com/gazishawon999/civic-pulse.git](https://github.com/gazishawon999/civic-pulse.git)
cd civic-pulse
```

### Step 2: Install & Run the Client

```bash
cd civic-pulse-client
npm install
```

Create `civic-pulse-client/.env.local` (see [Environment Variables](#-environment-variables)), then run:

```bash
npm run dev
```

Frontend runs at: `http://localhost:3000`

### Step 3: Install & Run the Server

Open a second terminal from the repository root:

```bash
cd civic-pulse-server
npm install
```

Create `civic-pulse-server/.env` (see [Environment Variables](#-environment-variables)), then run:

```bash
npm run dev
```

Backend API runs at: `http://localhost:5000` (health check: `GET /` → `{ "ok": true, "name": "Civic Pulse API" }`).

### Step 4: Seed Sample Events (Optional)

```bash
cd civic-pulse-server
npm run seed
```

> **Note:** `npm run seed` inserts 8 upcoming sample events using `insertMany` without clearing existing records; run it once to avoid duplicates.

### Production Scripts

| Application | Build Command   | Start Command |
| ----------- | --------------- | ------------- |
| Client      | `npm run build` | `npm start`   |
| Server      | _None required_ | `npm start`   |

> **Important:** Both the client and server must run concurrently so the Express API can fetch public signing keys from `${CLIENT_URL}/api/auth/jwks`.

---

## 🔐 Environment Variables

Never commit `.env` or `.env.local` files to version control.

### Client (`civic-pulse-client/.env.local`)

```env
# Express API Origin (do NOT append /api)
NEXT_PUBLIC_API_URL=http://localhost:5000

# MongoDB Connection (used by Better Auth adapter)
MONGODB_URI=your_mongodb_connection_string
MONGODB_DB=civic_pulse_db

# Better Auth Configuration
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=your_strong_better_auth_secret

# Google OAuth (optional — required for Google Sign-In)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

### Server (`civic-pulse-server/.env`)

```env
# Server Port (defaults to 5000)
PORT=5000

# MongoDB Connection (must match client MONGODB_DB)
MONGODB_URI=your_mongodb_connection_string
MONGODB_DB=civic_pulse_db

# Allowed Client Origin (used for CORS and JWKS endpoint)
CLIENT_URL=http://localhost:3000
```

**Configuration Notes:**

- `NEXT_PUBLIC_API_URL` must **not** include `/api`, as Express mounts routes directly at `/events` and `/joins`.
- `MONGODB_DB` (client) and `DB_NAME` (server) must point to the exact same MongoDB database.
- `CLIENT_URL` on the server must match the active client origin for both CORS and JWKS verification.

---

## 🗄️ Database Structure

Civic Pulse uses **MongoDB** with the native Node.js driver. Indexes are automatically created on server startup in `civic-pulse-server/src/db.js`.

- **`events`**: Stores `title`, `description`, `eventType`, `thumbnail`, `location`, `eventDate`, `creatorEmail`, `creatorName`, `creatorImage`, `participants`, `createdAt`, and optional `updatedAt`.
  - **Indexes:** `{ eventDate: 1 }`, `{ creatorEmail: 1 }`
- **`joins`**: Stores `eventId`, `eventTitle`, `userEmail`, `userName`, `userImage`, and `joinedAt`.
  - **Indexes:** Unique compound `{ eventId: 1, userEmail: 1 }` (prevents duplicate joins)
- **Better Auth collections:** Managed automatically by the Better Auth MongoDB adapter in the same database.

```text
User (1) ──creates──▶ (N) Events            [matched by creatorEmail]
User (1) ──joins────▶ (N) Joins ──▶ (1) Event   [linked by joins.eventId]
Event (1) ─has──────▶ (N) Joins             [cascade-deleted with Event]
```

---

## 🛡️ Security

- **Better Auth & Asymmetric JWKS:** Passwords and sessions are managed by Better Auth; Express verifies API Bearer JWTs against the Next.js public JWKS endpoint using `jose`.
- **Server-Side Ownership Enforcement:** Event update and delete routes verify `event.creatorEmail === req.user.email` (`403 Forbidden` otherwise).
- **Trusted Token Identity:** Creator and participant identities are extracted exclusively from verified JWT claims—never trusted from client request bodies.
- **Database-Level Duplicate Prevention:** Enforced via the unique compound index on `(eventId, userEmail)`.
- **Regex Injection Protection:** Search inputs are escaped before building MongoDB `$regex` queries.
- **Origin-Restricted CORS & Safe Redirects:** CORS is restricted to `CLIENT_URL`, and post-login redirects only allow safe relative paths starting with `/`.
- **Secret Isolation:** Only `NEXT_PUBLIC_API_URL` is exposed to the browser; all database and auth secrets remain server-side.

---

## 🧪 Examiner Test Credentials and Evaluation Guide

Use the following demo account to test authenticated features immediately:

| Role      | Email                 | Password      |
| --------- | --------------------- | ------------- |
| Demo User | `demo@civicpulse.com` | `Demo@123456` |

### Quick Evaluation Steps

1. **Public Discovery:** Open `/events` to test searching by keyword, filtering by event type, and sorting by date.
2. **Authentication:** Log in on `/login` using `demo@civicpulse.com` / `Demo@123456` (or register a new account on `/register`).
3. **Host an Event:** Navigate to `/create-event`, check the live preview card, and publish a future event.
4. **Join & Leave:** Open any upcoming event on `/events/[id]`, click **Join Event**, verify it appears on `/joined-events`, and test leaving it.
5. **Manage & Ownership:** Open `/manage-events` to edit or delete your created event and confirm clean removal.
6. **Profile & Theme:** Update your display name on `/profile` and toggle between the light (`civic`) and dark (`civicdark`) themes.

---

## 👨‍💻 Team Members

Developed collaboratively for the **Software Engineering Laboratory (`06133230`)** course at **Eastern University**.

| No. | Name           | Student ID | Proposal Responsibility Area     | GitHub                                             |
| --- | -------------- | ---------- | -------------------------------- | -------------------------------------------------- |
| 01  | Shawon Gazi    | 241400031  | Identity, Access & Platform      | [@gazishawon999](https://github.com/gazishawon999) |
| 02  | Shobnom Shanaz | 241400036  | Events Management                | [@shobnomshanaz](https://github.com/shobnomshanaz) |
| 03  | Md. Al-Sharif  | 241400037  | Participation, Dashboard & Admin | [@SharifZX](https://github.com/SharifZX)           |

---

## 🔮 Future Improvements

Planned enhancements identified from the project proposal and codebase review:

- **Administrator Role & Moderation:** Role-based access control (RBAC) for hiding/restoring events and viewing platform-wide moderation summaries.
- **Pagination & Participant Capacity:** Server-side page/offset pagination and optional `maxParticipants` limits with full-event handling.
- **Personal Dashboard & Volunteer Roster:** Hosted vs. joined summary statistics and an organizer view of registered participants.
- **Automated Testing & CI/CD:** Jest + Supertest API test suite, `eslint-config-next` lint script, and GitHub Actions pipelines.
- **Direct Image Uploads:** Cloud storage integration (e.g., Cloudinary/S3) instead of external image URLs.
- **Security & Privacy Hardening:** Rate limiting, Helmet security headers, explicit JWT issuer/audience checks, email verification, password reset, and omitting raw `creatorEmail` from public responses.
- **Atomic Counters & Notifications:** Transactional participant counter updates, email reminders, functional newsletter backend, map integration, and Bangla/English localization.

---

## 🙏 Acknowledgements

- **Nishat Tasnim Shithy**, Lecturer, Department of CSE, Eastern University — for the course guidance, project requirements, and evaluation framework.
- The open-source communities behind **Next.js**, **React**, **Tailwind CSS**, **DaisyUI**, **Better Auth**, **Express.js**, **MongoDB**, **jose**, **react-hot-toast**, **react-icons**, and **SweetAlert2**.
- **picsum.photos** for placeholder thumbnails used in the seed script.

---

## 📄 License

This project was developed for academic purposes as part of the Software Engineering Laboratory course at Eastern University. All rights reserved by the project contributors unless otherwise specified.

---

<p align="center">
  <strong>Made with ❤️ by the Civic Pulse Team</strong><br />
  <em>Discover Events. Empower Communities. Act Together.</em>
</p>
