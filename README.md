<h1>
  <img src="./civic-pulse-client/public/logo.svg" alt="LOGO" width="50" height="50" align="center" /> Civic Pulse — Community & Social-Service Events Platform
</h1>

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

Anyone can publicly browse, search, and filter upcoming events, while registered users can host and manage their own events, see who has joined them, join or leave initiatives, and manage their profiles with server-side authentication and ownership enforcement.

🌐 **Live Website:** _Coming soon_  
📦 **GitHub Repository:** [https://github.com/gazishawon999/civic-pulse](https://github.com/gazishawon999/civic-pulse)  
📄 **Project Proposal:** [`docs/Civic_Pulse_Project_Proposal.pdf`](docs/Civic_Pulse_Project_Proposal.pdf)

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
- [Project Scope](#-project-scope)
- [Key Features](#-key-features)
- [Implementation Status](#-implementation-status)
- [User Roles and Permission Matrix](#-user-roles-and-permission-matrix)
- [Use Cases](#-use-cases)
- [Technology Stack](#-technology-stack)
- [System Architecture](#-system-architecture)
- [Project Structure](#-project-structure)
- [Installation and Setup](#-installation-and-setup)
- [Environment Variables](#-environment-variables)
- [API Endpoints](#-api-endpoints)
- [Database Structure](#-database-structure)
- [Security](#-security)
- [Examiner Test Credentials and Evaluation Guide](#-examiner-test-credentials-and-evaluation-guide)
- [Development Process](#-development-process)
- [Testing Strategy](#-testing-strategy)
- [Team Members](#-team-members)
- [Limitations](#-limitations)
- [Future Improvements](#-future-improvements)
- [Acknowledgements](#-acknowledgements)
- [License](#-license)

---

## 🎯 Project Overview

### Problem Statement

Community and social-service initiatives are often announced across disconnected social media groups and informal channels. As a result:

- Volunteers struggle to discover upcoming local events or track the ones they have joined.
- Organizers lack a centralized tool to publish and manage their events or see how many people have joined.
- Event platforms need reliable ownership controls to ensure only legitimate creators can manage their events.

### Solution

Civic Pulse addresses these challenges with a decoupled full-stack architecture:

- **Public Discovery:** Visitors can search, filter, and sort upcoming events without logging in.
- **Event Management:** Authenticated users can create, update, and delete their own events.
- **Participation:** Volunteers can join or leave upcoming events with duplicate-join protection and participant counts.
- **Organizer Tools:** Event owners can view, search, and paginate through their event participants.

### 🌍 Supported Event Types

| Category             | Category          | Category       |
| -------------------- | ----------------- | -------------- |
| 🧹 Cleanup           | 🌳 Plantation     | 🎁 Donation    |
| 🍲 Food Distribution | 🩸 Blood Donation | 🏥 Health Camp |
| 📚 Education         | 📢 Awareness      | ✨ Others      |

---

## 🧭 Project Scope

| In Scope                                                   | Out of Scope                                   |
| ---------------------------------------------------------- | ---------------------------------------------- |
| Registration, login, logout, and profile update            | Online payments or donations                   |
| Email input validation during registration                 | Email and push notifications                   |
| Public browsing, search, filter, sort, and pagination      | Image file uploads (images are stored as URLs) |
| Event creation, editing, and deletion by owners            | Real-time chat or live updates                 |
| Joining/leaving events and joined-event list               | Native mobile applications                     |
| Organizer participant list                                 | Advanced analytics and reporting               |
| User dashboard (hosted and joined events)                  | Social comments and ratings                    |
| Automated backend tests, API documentation, and deployment | —                                              |

> This is the scope defined in the project proposal. See [Implementation Status](#-implementation-status) for what is currently built.

---

## ✨ Key Features

### 🎨 User Interface

- Responsive design with Tailwind CSS 4 and DaisyUI 5.
- Custom light and dark themes.
- Loading states, empty states, notifications, and custom error pages.

### 🔐 Authentication & Security

- Email/password registration and Google Sign-In using Better Auth.
- Email input validation during manual registration.
- Secure sessions, JWT authentication, and protected routes.
- Server-side ownership verification for event management.

### 🔎 Event Discovery

- Browse upcoming community events publicly.
- Search by event title or location.
- Filter by event category and sort by date.
- View detailed event information.

### 📅 Event Management

- Create events with a live preview.
- Manage, edit, and delete personally hosted events.
- Automatically remove related join records when an event is deleted.

### 🤝 Event Participation

- Join and leave upcoming events.
- Prevent duplicate participation and maintain participant counts.
- View joined events and organizer-specific participant lists.
- Search and paginate participant records.

### 👤 Profile Management

- Update display name and profile photo URL.
- Display registered email as read-only information.
- Provide user feedback through toast notifications and confirmation dialogs.

---

## 📊 Implementation Status

Progress against the proposal's feature list.

**Legend:** ✅ Done · 🟡 In Progress / Partial · ⏳ Planned

| #   | Feature                                     | Status | Notes                                            |
| --- | ------------------------------------------- | :----: | ------------------------------------------------ |
| 1   | Registration, login, and logout             |   ✅   | Email/password and Google Sign-In                |
| 2   | Email input validation                      |   ✅   | Implementation and testing to be completed       |
| 3   | Profile view and update                     |   ✅   | Name and photo URL                               |
| 4   | Event listing with search, filter, and sort |   ✅   | —                                                |
| 5   | Pagination of event list                    |   ✅   | Currently available on the participant list only |
| 6   | Event details page                          |   ✅   | —                                                |
| 7   | Create, edit, and delete own events         |   ✅   | —                                                |
| 8   | Optional participant capacity               |   ⏳   | `maxParticipants`                                |
| 9   | Join and leave events                       |   ✅   | Duplicate-join prevention                        |
| 10  | Joined-events list                          |   ✅   | —                                                |
| 11  | Organizer participant list                  |   ✅   | —                                                |
| 12  | User dashboard                              |   ✅   | Separate Manage Events and Joined Events pages   |
| 13  | Light/dark theme and responsive layout      |   ✅   | —                                                |
| 14  | Automated tests and API documentation       |   ✅   | API reference available; automated tests planned |

---

## 👥 User Roles and Permission Matrix

Civic Pulse implements **Guest** and **Registered User** access, with **ownership-based authorization** for event management. A registered user can act as both a volunteer and an event organizer.

| Action / Capability              | Guest / Visitor | Registered User | Event Owner (`creatorEmail` match) |
| -------------------------------- | :-------------: | :-------------: | :--------------------------------: |
| Browse, search, filter, and sort |       ✅        |       ✅        |                 ✅                 |
| View event details               |       ✅        |       ✅        |                 ✅                 |
| Register / Log in                |       ✅        |        —        |                 —                  |
| Create new events                |       ❌        |       ✅        |                 ✅                 |
| Join / Leave upcoming events     |       ❌        |       ✅        |                 ✅                 |
| View joined and hosted events    |       ❌        |       ✅        |                 ✅                 |
| Update own profile               |       ❌        |       ✅        |                 ✅                 |
| Edit / Delete an event           |       ❌        |       ❌        |          Own events only           |
| View participant list            |       ❌        |       ❌        |          Own events only           |

---

## 📋 Use Cases

| ID    | Use Case                 | Actor           | Alternative / Error Flow                               |
| ----- | ------------------------ | --------------- | ------------------------------------------------------ |
| UC-01 | Browse and search events | Guest, User     | No match: empty-state message                          |
| UC-02 | Register and log in      | Guest           | Invalid input or existing account: error message       |
| UC-03 | Create event             | Registered User | Invalid data: field errors; not logged in: go to login |
| UC-04 | Join event               | Registered User | Already joined or event past: join is rejected         |
| UC-05 | Leave event              | Registered User | Not joined: error message                              |
| UC-06 | Edit / delete own event  | Event Owner     | Not the owner: access denied                           |
| UC-07 | View participants        | Event Owner     | Not the owner: access denied                           |

> Use case, activity, and E-R diagrams are available in the [project proposal](docs/Civic-Pulse-project-proposal.pdf).

---

## 🧰 Technology Stack

### Frontend (`civic-pulse-client`)

| Technology              | Version  | Purpose                                              |
| ----------------------- | -------- | ---------------------------------------------------- |
| Next.js (App Router)    | 16.4.6   | Page routing, Better Auth route handler, builds      |
| React & React DOM       | 19.3.0   | Component-based interactive UI                       |
| JavaScript (ES Modules) | —        | Application codebase (no TypeScript)                 |
| Tailwind CSS            | 4.3.5    | Utility-first styling                                |
| DaisyUI                 | 5.8.2    | UI components and custom themes                      |
| Better Auth             | 1.7.29   | Email/password auth, Google OAuth, sessions, and JWT |
| MongoDB Node Driver     | 6.22.0   | MongoDB adapter connection for Better Auth           |
| react-hot-toast         | 2.6.1    | Toast notifications                                  |
| SweetAlert2             | 11.26.26 | Confirmation dialogs                                 |
| react-icons             | 5.7.0    | Icon library                                         |

### Backend (`civic-pulse-server`)

| Technology          | Version | Purpose                                      |
| ------------------- | ------- | -------------------------------------------- |
| Node.js             | LTS     | Runtime environment                          |
| Express.js          | 4.22.3  | REST API routing and request handling        |
| MongoDB Node Driver | 6.22.0  | Native NoSQL operations and index management |
| jose                | 5.10.0  | JWT signature verification using remote JWKS |
| cors                | 2.8.6   | Credential-aware, origin-restricted CORS     |
| dotenv              | 16.6.1  | Environment variable configuration           |

### Development Tools

- Git & GitHub (feature-branch workflow)
- Visual Studio Code
- npm
- OpenCode
- Gemini
- Vercel
- Render

---

## 🧱 System Architecture

Civic Pulse uses a **two-application, three-tier architecture** inside a single Git repository. Both `civic-pulse-client` and `civic-pulse-server` are independent npm projects communicating through JSON REST APIs and asymmetric JWKS token verification.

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
│   │   │   ├── participant-list/
│   │   │   │   ├── page.js                 # Protected organizer events overview
│   │   │   │   └── [eventId]/page.js       # Owner-only participant list
│   │   │   ├── profile/page.js             # Protected profile update page
│   │   │   ├── register/page.js            # Registration page
│   │   │   ├── globals.css                 # Tailwind 4 + DaisyUI themes
│   │   │   ├── layout.js                   # Root layout, navbar, footer, toaster
│   │   │   ├── not-found.js                # Custom 404 page
│   │   │   └── page.js                     # Landing page
│   │   ├── components/                     # EventCard, EventForm, Hero, Navbar, Skeletons, etc.
│   │   └── lib/                            # api.js, auth.js, auth-client.js, constants.js, format.js, validators.js
│   ├── jsconfig.json
│   ├── next.config.mjs
│   └── package.json
│
├── civic-pulse-server/                     # Independent Express 4 REST API
│   ├── src/
│   │   ├── middleware/
│   │   │   └── auth.js                     # verifyJWT via remote JWKS
│   │   ├── routes/
│   │   │   ├── events.js                   # Event CRUD, search, validation, participants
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

- **Node.js** (modern LTS recommended) and **npm**
- **Git**
- **MongoDB** (MongoDB Atlas cluster or local MongoDB instance)
- **Google OAuth Credentials** _(optional — required only for Google Sign-In)_

### Step 1: Clone the Repository

```bash
git clone https://github.com/gazishawon999/civic-pulse.git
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

> **Note:** `npm run seed` inserts 8 upcoming sample events using `insertMany` without clearing existing records. Run it once to avoid duplicates.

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

### Configuration Notes

- `NEXT_PUBLIC_API_URL` must **not** include `/api`, as Express mounts routes directly at `/events` and `/joins`.
- `MONGODB_DB` must be set in both apps and point to the exact same MongoDB database.
- `CLIENT_URL` on the server must match the active client origin for both CORS and JWKS verification.

---

## 🔌 API Endpoints

| Method | Route                      | Access      | Purpose                                             |
| ------ | -------------------------- | ----------- | --------------------------------------------------- |
| GET    | `/`                        | Public      | Health check                                        |
| GET    | `/events`                  | Public      | Upcoming events (`search`, `type`, `sort`, `limit`) |
| GET    | `/events/:id`              | Public      | Event details                                       |
| GET    | `/events/mine`             | JWT         | Events created by me                                |
| GET    | `/events/:id/participants` | JWT + owner | Participant list (`search`, `page`, `limit`)        |
| POST   | `/events`                  | JWT         | Create event                                        |
| PUT    | `/events/:id`              | JWT + owner | Update event                                        |
| DELETE | `/events/:id`              | JWT + owner | Delete event and its joins                          |
| GET    | `/joins/me`                | JWT         | Events I joined                                     |
| GET    | `/joins/status/:eventId`   | JWT         | Whether I joined an event                           |
| POST   | `/joins/:eventId`          | JWT         | Join an event                                       |
| DELETE | `/joins/:eventId`          | JWT         | Leave an event                                      |

---

## 🧩 Database Structure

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

## 🔒 Security

- **Better Auth & Asymmetric JWKS:** Passwords and sessions are managed by Better Auth; Express verifies API Bearer JWTs against the Next.js public JWKS endpoint using `jose`.
- **Server-Side Ownership Enforcement:** Event update, delete, and participant-list routes verify `event.creatorEmail === req.user.email` (`403 Forbidden` otherwise).
- **Trusted Token Identity:** Creator and participant identities are extracted exclusively from verified JWT claims—never trusted from client request bodies.
- **Database-Level Duplicate Prevention:** Enforced via the unique compound index on `(eventId, userEmail)`.
- **Input Validation:** Registration email input is validated before account creation. Server-side validation should remain authoritative for security.
- **Regex Injection Protection:** Search inputs are escaped before building MongoDB `$regex` queries.
- **Origin-Restricted CORS & Safe Redirects:** CORS is restricted to `CLIENT_URL`, and post-login redirects only allow safe relative paths starting with a single `/`.
- **Secret Isolation:** Only `NEXT_PUBLIC_API_URL` is exposed to the browser; all database and auth secrets remain server-side.

---

## 🧪 Examiner Test Credentials and Evaluation Guide

Use the following demo account to test authenticated features immediately:

| Role      | Email              | Password  |
| --------- | ------------------ | --------- |
| Demo User | `demo@outlook.com` | `Cp@123#` |

### Quick Evaluation Steps

1. **Public Discovery:** Open `/events` to test searching by keyword, filtering by event type, and sorting by date.
2. **Authentication:** Log in on `/login` using the demo credentials above, or register a new account on `/register`.
3. **Email Validation:** During manual registration, test a correctly formatted email address and an invalid email format.
4. **Host an Event:** Navigate to `/create-event`, check the live preview card, and publish a future event.
5. **Join & Leave:** Open an upcoming event on `/events/[id]`, click **Join Event**, verify it appears on `/joined-events`, and test leaving it.
6. **Participant List:** Join your event from a second account, then open `/participant-list` as the owner and search the list.
7. **Manage & Ownership:** Open `/manage-events` to edit or delete your created event and confirm clean removal.
8. **Profile & Theme:** Update your display name on `/profile` and toggle between the light (`civic`) and dark (`civicdark`) themes.

---

## 🔄 Development Process

The team follows a lightweight Agile (Scrum-style) plan of three two-week sprints:

| Sprint   | Weeks | Focus                                                                             |
| -------- | :---: | --------------------------------------------------------------------------------- |
| Sprint 1 |  1–2  | Requirements, database and UI design, scaffolding, authentication                 |
| Sprint 2 |  3–4  | Event CRUD, search/filter/pagination, join/leave/capacity, dashboard              |
| Sprint 3 |  5–6  | Security hardening, participant list, testing, API docs, deployment, presentation |

**Git workflow:** `main` holds working, reviewed code; `develop` is the integration branch; each task gets its own `feature/*` or `fix/*` branch and is merged through a pull request.

---

## 🧪 Testing Strategy

| Level              | Method                                                           | Tools                            | Status  |
| ------------------ | ---------------------------------------------------------------- | -------------------------------- | ------- |
| Unit and API tests | Validation, ownership, duplicate join, capacity, pagination      | Jest, Supertest                  | Planned |
| Frontend testing   | Manual test cases for forms, navigation, errors, and email input | Browser, responsive mode         | Manual  |
| Integration        | Register → create → join → leave → delete → participants         | Manual checklist                 | Manual  |
| Static checks      | Linting and formatting on pull requests                          | ESLint, Prettier, GitHub Actions | Planned |

---

## 👨‍💻 Team Members

Developed collaboratively for the **Software Engineering Laboratory (`06133230`)** course at **Eastern University**.

| No. | Name           | Student ID | Proposal Responsibility Area | GitHub                                             |
| --- | -------------- | ---------- | ---------------------------- | -------------------------------------------------- |
| 01  | Shawon Gazi    | 241400031  | Identity, Access & Platform  | [@gazishawon999](https://github.com/gazishawon999) |
| 02  | Shobnom Shanaz | 241400036  | Events Management            | [@shobnomshanaz](https://github.com/shobnomshanaz) |
| 03  | Md. Al-Sharif  | 241400037  | Participation & Dashboard    | [@SharifZX](https://github.com/SharifZX)           |

---

## 🚧 Limitations

- **Immutable email:** Email links users to their events and joins, so it cannot be changed after registration.
- **Classroom-scale hosting:** Designed for free-tier academic deployment; not load-tested.
- **Auth library dependency:** User and session collections follow Better Auth's internal schema.
- **No email verification:** Email format validation does not confirm ownership of an email address.

---

## 🔮 Future Improvements

### Remaining Proposal Work

- Event-list pagination and optional participant capacity (`maxParticipants`)
- A unified dashboard for hosted and joined events
- Jest + Supertest test suite, linting, and GitHub Actions
- Rate limiting and security headers

### Beyond the Current Scope

- Administrator role with event moderation
- Event image uploads using cloud storage
- Email notifications and reminders
- Email verification and password reset
- Event reviews, comments, and volunteer hour tracking
- Map integration, reporting, and analytics dashboard
- Bangla and English language support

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
