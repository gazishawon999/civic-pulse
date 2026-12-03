# 🎬 StudioSpace — Creative Workspace & Studio Booking Platform

**StudioSpace** is a modern peer-to-peer creative workspace and production studio-sharing platform designed for creators, photographers, filmmakers, podcasters, musicians, and other creative professionals.

The platform allows studio owners to showcase and manage their creative spaces, while creators can explore available studios, view detailed information, and book suitable workspaces for their projects.

Our goal is to make discovering and reserving creative spaces easier through a user-friendly interface, secure authentication, transparent pricing, and efficient booking management.

🌐 **Live Website:** [Add Your Deployed Client URL]

🖥️ **Client Repository:** [Add Client GitHub URL]

⚙️ **Server Repository:** [Add Server GitHub URL]

---

## 📌 Table of Contents

- [Project Overview](#-project-overview)
- [Key Features](#-key-features)
- [User Roles](#-user-roles)
- [Technology Stack](#-technology-stack)
- [Project Architecture](#-project-architecture)
- [Project Structure](#-project-structure)
- [Installation and Setup](#-installation-and-setup)
- [Environment Variables](#-environment-variables)
- [API and Authentication](#-api-and-authentication)
- [Booking Workflow](#-booking-workflow)
- [Security](#-security)
- [Examiner Test Credentials](#-examiner-test-credentials)
- [Team Members](#-team-members)
- [Future Improvements](#-future-improvements)
- [Acknowledgements](#-acknowledgements)

---

## 🎯 Project Overview

StudioSpace is built to connect creative professionals with studio owners who have spaces available for photography, filmmaking, podcast recording, music production, workshops, and other creative activities.

Instead of searching for creative spaces through multiple platforms, users can explore available studios in one place.

Studio owners can publish their studio information, manage listings, and monitor booking requests. Creators can browse studio details, check pricing, and submit booking requests.

The application provides a complete workflow for studio discovery, listing management, authentication, and booking operations.

### 🎨 Available Studio Categories

- 📸 Photo Studios
- 🎥 Film Stages
- 🎙️ Podcast Lounges
- 🎵 Music Suites
- 🎨 Art Workshops
- 🏢 Other Creative Workspaces

---

## ✨ Key Features

### 1. Modern and Responsive Interface

- Clean, modern, and user-friendly design.
- Responsive layout for desktop, tablet, and mobile devices.
- Consistent navigation and reusable UI components.
- Light and dark theme support.
- Loading states, empty states, and custom error pages.

### 2. User Authentication

- User registration with name, email, photo, and password.
- Email and password-based login.
- Google social authentication.
- Protected routes for authenticated users.
- Persistent authentication state.
- Secure session and API authentication handling.
- Safe internal redirect handling after authentication.

### 3. Studio Exploration

- Browse available creative studios.
- View studio title, category, location, hourly rate, and rating.
- Explore detailed studio information.
- Discover studios based on categories.
- View studio amenities, host information, and other details.

### 4. Studio Management

Authenticated users can manage their own studio listings.

- Add new studio listings.
- Upload studio images.
- Provide studio descriptions and amenities.
- Set hourly rates and security deposits.
- Define maximum studio capacity.
- Update existing studio information.
- Delete studio listings with confirmation.

### 5. Booking Management

- Submit studio booking requests.
- Calculate booking prices based on hourly rates and duration.
- Maintain booking status.
- View personal booking history.
- Cancel eligible pending bookings.
- Prevent overlapping confirmed bookings for the same studio.
- Handle booking operations securely on the server.

### 6. User Dashboard

- View dashboard statistics.
- Monitor studio listings.
- Track booking activity.
- View pending booking information.
- Access relevant management features.

### 7. User Experience

- Toast notifications for success and error feedback.
- Custom confirmation dialogs.
- Branded loading states.
- Helpful empty states.
- Custom not-found page.
- Consistent error handling.

---

## 👥 User Roles

StudioSpace provides functionality for two primary types of users.

| Role                | Responsibilities                                                      |
| ------------------- | --------------------------------------------------------------------- |
| Studio Owner / Host | Add, update, and manage studio listings and monitor booking requests. |
| Creator / Customer  | Explore studios, view studio details, and request bookings.           |

A registered user can use the available platform features according to their authentication status and resource ownership.

---

## 🛠️ Technology Stack

### Frontend

| Technology                        | Purpose                                 |
| --------------------------------- | --------------------------------------- |
| Next.js                           | React framework and application routing |
| React                             | Building interactive user interfaces    |
| TypeScript                        | Type-safe application development       |
| Tailwind CSS                      | Utility-first styling                   |
| shadcn/ui / Base UI               | Reusable interface components           |
| Better Auth React Client          | Client-side authentication              |
| React Toastify / Toast Components | User notifications                      |

### Backend

| Technology                  | Purpose                               |
| --------------------------- | ------------------------------------- |
| Node.js                     | JavaScript runtime                    |
| Express.js                  | REST API development                  |
| MongoDB                     | NoSQL database                        |
| Better Auth                 | Authentication and session management |
| JSON Web Token (JWT)        | API authentication                    |
| Cookie-based Authentication | Secure session exchange               |
| ImgBB                       | Studio image hosting                  |

### Development Tools

- Git and GitHub
- Visual Studio Code
- Postman
- npm
- OpenCode (AI-assisted development)

---

## 🏗️ Project Architecture

StudioSpace follows a separate client-server architecture.

```text
                 ┌──────────────────────────┐
                 │        User / Client     │
                 └────────────┬─────────────┘
                              │
                              ▼
                 ┌──────────────────────────┐
                 │       Next.js Client     │
                 │   React + TypeScript     │
                 └────────────┬─────────────┘
                              │
                       HTTP Requests
                              │
                              ▼
                 ┌──────────────────────────┐
                 │      Express Server     │
                 │       REST APIs         │
                 └────────────┬─────────────┘
                              │
               ┌──────────────┼──────────────┐
               ▼              ▼              ▼
        ┌────────────┐ ┌────────────┐ ┌────────────┐
        │ Better Auth│ │ JWT / CSRF │ │  ImgBB API │
        │            │ │ Middleware │ │            │
        └────────────┘ └────────────┘ └────────────┘
               │              │
               └──────┬───────┘
                      ▼
              ┌────────────────┐
              │    MongoDB     │
              │    Database    │
              └────────────────┘
```

### Authentication Architecture

The application uses Better Auth for user authentication and session management.

After successful authentication, the client exchanges the Better Auth session with the Express server to establish an API JWT session.

The Express server issues the JWT through an HTTPOnly cookie. Protected API requests are authenticated using this cookie.

This architecture keeps sensitive authentication credentials away from browser-accessible JavaScript storage.

---

## 📂 Project Structure

The project is maintained in two separate repositories.

### Client Repository

```text
studiospace-client/
│
├── public/
│
├── src/
│   ├── app/
│   │   ├── login/
│   │   ├── register/
│   │   ├── studios/
│   │   ├── add-studio/
│   │   ├── my-listings/
│   │   ├── my-bookings/
│   │   └── dashboard/
│   │
│   ├── components/
│   │   ├── auth/
│   │   ├── layout/
│   │   ├── shared/
│   │   └── ui/
│   │
│   ├── lib/
│   ├── hooks/
│   └── types/
│
├── .env.local.example
├── package.json
└── README.md
```

### Server Repository

```text
studiospace-server/
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   └── server.js
│
├── .env.example
├── package.json
└── README.md
```

_Note: The structure above represents the main architectural organization. Actual files and directories may vary depending on the current implementation._

---

## 🚀 Installation and Setup

Follow the steps below to run StudioSpace locally.

### Prerequisites

Make sure the following tools are installed:

- Node.js (LTS recommended)
- npm
- Git
- MongoDB Atlas account or a local MongoDB instance
- Google OAuth credentials
- ImgBB API key

### Step 1: Clone the Repositories

Clone the client and server repositories separately.

```bash
# Clone Client
git clone YOUR_CLIENT_REPOSITORY_URL

# Clone Server
git clone YOUR_SERVER_REPOSITORY_URL
```

### Step 2: Install Client Dependencies

```bash
cd studiospace-client

npm install
```

### Step 3: Configure Client Environment

Create a `.env.local` file in the client root directory.

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Step 4: Run the Client

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:3000
```

### Step 5: Install Server Dependencies

Open another terminal and navigate to the server directory.

```bash
cd studiospace-server

npm install
```

### Step 6: Configure Server Environment

Create a `.env` file in the server root directory and configure the required environment variables.

See the [Environment Variables](#-environment-variables) section below.

### Step 7: Run the Server

```bash
npm run dev
```

The backend API will be available at:

```text
http://localhost:5000
```

**Important:** Both the frontend and backend must be running simultaneously for the complete application to work.

---

## 🔐 Environment Variables

Never commit real API keys, database credentials, OAuth secrets, JWT secrets, or other sensitive information to GitHub.

### Client `.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Server `.env`

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGODB_URI=your_mongodb_connection_string
DB_NAME=studiospace

# Client URL / CORS
CLIENT_URL=http://localhost:3000

# Better Auth Configuration
BETTER_AUTH_SECRET=your_better_auth_secret
BETTER_AUTH_URL=http://localhost:5000

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Express JWT Configuration
JWT_SECRET=your_strong_jwt_secret
JWT_ISSUER=studiospace-api
JWT_AUDIENCE=studiospace-client

# Image Upload
IMGBB_API_KEY=your_imgbb_api_key
```

**Important configuration notes:**

- These are example variable names. Before running the application, compare them with the actual environment variable names referenced in the server configuration files.
- `BETTER_AUTH_URL` must match the actual origin used by the Better Auth server.
- Configure the Google OAuth authorized origins and callback URL according to the Better Auth configuration.
- Use a strong, unique secret for each authentication system.
- Keep the `.env` and `.env.local` files out of version control.
- Never expose server-side secrets through `NEXT_PUBLIC_` variables.

---

## 🔌 API and Authentication

The Express server provides REST API endpoints for authentication, studio management, bookings, and dashboard operations.

### Authentication Endpoints

| Method      | Endpoint          | Description                                              |
| ----------- | ----------------- | -------------------------------------------------------- |
| POST        | `/api/auth/token` | Exchanges the Better Auth session for an API JWT cookie. |
| GET         | `/api/auth/me`    | Returns the currently authenticated user.                |
| Better Auth | `/api/auth/*`     | Handles Better Auth authentication routes.               |

### Main API Modules

The backend is organized into the following functional modules:

- Authentication and session management
- Studio listing management
- Booking management
- Dashboard statistics
- Image upload handling
- Request validation and security middleware

For the complete and exact API route list, refer to the server repository's route definitions.

---

## 📅 Booking Workflow

The booking system follows a structured reservation workflow.

1. A user explores available studios.
2. The user selects a studio and views its details.
3. The user chooses the booking date and duration.
4. The system calculates the booking amount using the hourly rate and selected duration.
5. The booking request is submitted with a `Pending` status.
6. The relevant booking management process updates its status.
7. Confirmed bookings are checked for overlapping time slots.

### Booking Status

| Status    | Description                               |
| --------- | ----------------------------------------- |
| Pending   | Booking request is awaiting confirmation. |
| Confirmed | Booking has been confirmed.               |
| Completed | Booking has been completed.               |
| Cancelled | Booking has been cancelled.               |

### Booking Conflict Prevention

The server checks for overlapping confirmed bookings for the same studio and date.

The overlap condition is:

```js
newStart < existingEnd && newEnd > existingStart;
```

This prevents conflicting confirmed reservations from being accepted.

Transaction-dependent booking operations require a MongoDB deployment that supports transactions, such as a replica set or MongoDB Atlas configuration.

---

## 🛡️ Security

Security is an important part of StudioSpace's architecture.

The application includes the following security measures:

- Better Auth-based authentication and session validation.
- JWT-based authentication for protected Express API routes.
- HTTPOnly cookies for API JWT storage.
- CSRF protection using a double-submit cookie mechanism.
- Origin validation for protected requests.
- Credential-aware CORS configuration.
- Server-side ownership verification for studio operations.
- Protected routes for authenticated users.
- Safe internal redirect validation.
- Server-side handling of sensitive API keys.
- Input validation and error handling.

The backend is responsible for verifying user identity and resource ownership rather than trusting client-provided ownership information.

---

## 🧪 Examiner Test Credentials

The following credentials can be used by the examiner to test the application.

| Account      | Email          | Password          |
| ------------ | -------------- | ----------------- |
| Test User 01 | ADD_TEST_EMAIL | ADD_TEST_PASSWORD |
| Test User 02 | ADD_TEST_EMAIL | ADD_TEST_PASSWORD |

**Note:** Replace these placeholders with working demo accounts before submission. Never publish personal accounts, production credentials, or real secrets in this section.

If Google authentication is enabled for the deployed application, the examiner can also test the Google sign-in option.

---

## 👨‍💻 Team Members

This project was developed collaboratively as part of our university Software Engineering Lab course.

| No. | Name           | Student ID | Responsibilities                  |
| --- | -------------- | ---------- | --------------------------------- |
| 01  | Shawon Gazi    | 241400031  | Identity / Access & Platform      |
| 02  | Shobnom Shanaz | 241400036  | Events / Management               |
|  |
| 03  | Al-Sharif      | 241400037  | Participation / Dashboard & Admin |

### Team Collaboration

We used Git and GitHub for collaborative development and version control.

Our development workflow includes:

- Separate client and server repositories.
- Feature-based development branches.
- Collaborative code contributions.
- Pull requests and code reviews.
- Regular commits to track development progress.
- Integration and testing before final submission.

---

## 🔮 Future Improvements

Potential improvements for future versions include:

- Advanced studio search and filtering.
- Real-time availability calendar.
- Online payment gateway integration.
- Booking reminders and email notifications.
- Enhanced review and rating system.
- Advanced host analytics.
- Improved booking and cancellation policies.
- More detailed studio recommendation features.

---

## 🙏 Acknowledgements

We would like to express our gratitude to our course instructor for providing the project requirements, guidance, and opportunity to develop this application.

We also acknowledge the developers and communities behind the open-source technologies and tools used throughout this project.

---

## 📄 License

This project was developed for academic purposes as part of a university Software Engineering Lab assignment.

All rights reserved by the project contributors unless otherwise stated.

---

**Made with ❤️ by the StudioSpace Team**

_Discover Spaces. Book Studios. Create Without Limits._
