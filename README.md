# 🍽️ Mess Meter

**Your Voice. Your Food. Your Mess.**

Mess Meter is a web-based mess feedback and management platform. It gives students a place to rate meals and raise concerns, while hostel managers and platform creators get role-specific tools to review feedback and manage daily mess operations.

<p align="center">
  <a href="https://mess-meter.onrender.com"><strong>🌐 Open Mess Meter</strong></a>
</p>

<p align="center">
  <a href="https://github.com/NupurSaha000/mess-meter"><strong>💻 Source Code</strong></a>
</p>

> **Project status:** Demonstration project with sample accounts and sample data. The current implementation uses a local JSON file for storage; it is not yet configured as a production-ready service.

## ✨ Features

### 🎓 Student portal
- View the available breakfast, lunch, and dinner menus.
- Submit a meal rating from 1 to 5, with optional written feedback and tags.
- Raise a complaint under categories such as food quality, hygiene, cleanliness, or staff behaviour.
- View the mess information through a student-focused interface.

### 🧑‍🍳 Manager portal
- Review submitted meal feedback.
- View feedback trends and meal information.
- View student complaints and mark them as resolved.

### 🛡️ Creator portal
- View dashboard summaries for accounts, menus, reviews, and ratings.
- Create student and manager accounts.
- Change account roles and active/suspended status.
- Reset account passwords.
- Add or update meal menus.
- Configure platform settings and feedback options.
- Restore the demonstration data.

### 🎨 Interface
- Responsive layout for desktop and mobile screens.
- Dark and light themes.
- Role-specific navigation and dashboards.
- Icons from Lucide.

## 🧰 Tech Stack

| Area | Technology |
| --- | --- |
| Frontend | React |
| Build tool and development server | Vite |
| Backend | Node.js, Express |
| Styling | CSS |
| Icons | lucide-react |
| Authentication | Signed bearer tokens using Node.js crypto |
| Password storage | Node.js scrypt password hashing |
| Current data storage | Local JSON file |
| Hosting configuration | Render |
| Build checks | GitHub Actions |

## 🗂️ Project Structure

```text
mess-meter/
├── .github/
│   └── workflows/
│       └── build.yml       # Build and server syntax checks
├── src/
│   ├── main.jsx            # React application and role-based portals
│   └── styles.css          # Application styles and responsive layouts
├── .env.example            # Example environment configuration
├── .gitignore
├── index.html              # Vite application entry point
├── package.json            # Dependencies and npm scripts
├── render.yaml             # Render deployment configuration
├── server.js               # Express API, authentication and data handling
└── vite.config.js          # Vite configuration and API proxy
```

## 🚀 Run Locally

### Prerequisites
- Node.js 20 or later
- npm

### 1. Clone the repository

```bash
git clone https://github.com/NupurSaha000/mess-meter.git
cd mess-meter
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy the example file:

```bash
cp .env.example .env
```

Set a unique `SESSION_SECRET` (at least 32 characters) in `.env`. Keep real secrets out of Git and never commit your `.env` file.

The application also supports these variables:

| Variable | Purpose | Default |
| --- | --- | --- |
| `SESSION_SECRET` | Signs authentication tokens; required in production | Generated temporarily in development |
| `NODE_ENV` | Selects development or production behavior | — |
| `PORT` | Express server port | `3000` |
| `DATA_DIR` | Directory used for the JSON data file | `./data` |

### 4. Start the backend

In a terminal:

```bash
npm run api
```

The Express API starts on port `3000` by default.

### 5. Start the frontend

Open a second terminal in the project directory:

```bash
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). Vite proxies `/api` requests to the Express server.

### Production build

To create and serve a production build locally:

```bash
npm run build
npm start
```

The production server serves the built frontend from `dist` and exposes the API from the same Express application.

## 🔐 Demo Access

The app includes pre-seeded demonstration accounts. On the sign-in screen, use the **Demo Accounts** shortcuts to fill in an account.

| Role | Demo ID | Demo password |
| --- | --- | --- |
| Student | `STU001` | `demo1234` |
| Manager | `MGR001` | `demo1234` |
| Creator | `CRT001` | `demo1234` |

These credentials are public demonstration credentials, not private accounts. **Do not use them for real personal information or real mess operations.** Change or replace demo credentials before any real deployment.

## 🔌 API Overview

The Express server exposes endpoints grouped around these workflows:

| Area | Example endpoints | Purpose |
| --- | --- | --- |
| Health | `GET /api/health` | Service health check |
| Authentication | `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/password` | Sign-in, session identity and password changes |
| Student portal | `GET /api/portal/menus`, `POST /api/portal/reviews`, `POST /api/portal/complaints` | Menus, meal feedback and complaints |
| Manager portal | `GET /api/portal/reviews`, `GET /api/portal/complaints`, `PATCH /api/portal/complaints/:id/resolve` | Review and resolve feedback |
| Creator tools | `/api/users`, `/api/menus`, `/api/reviews`, `/api/settings` | Manage accounts, menus and settings |

Protected endpoints require a valid bearer token and enforce role checks on the server.

## ☁️ Deployment

The repository includes a `render.yaml` Blueprint for a Render Node.js web service. It defines:

- Build command: `npm install && npm run build`
- Start command: `npm start`
- Health check: `/api/health`
- Production environment and generated `SESSION_SECRET`

The configured public URL is:

**https://mess-meter.onrender.com**

### Important data-storage note

The current backend writes application data to `DATA_DIR/mess-meter.json`. The included Render configuration uses the Free plan and does not configure a persistent database. Render Free web services have an ephemeral filesystem, so changes to local files can be lost when the service restarts, spins down, or is redeployed. Treat the hosted version as a demo, not as durable storage. For a real deployment, move application data to a managed database (for example, PostgreSQL), review account/security requirements, and configure backups.

References: [Render Free service limitations](https://render.com/docs/free) · [Render data storage guidance](https://render.com/docs/faq)

## 🧪 Automated Build Check

GitHub Actions runs the workflow in `.github/workflows/build.yml` on pushes and pull requests to `main`. It:
1. Checks out the repository.
2. Sets up Node.js 20.
3. Installs dependencies.
4. Runs `npm run build`.
5. Runs `node --check server.js`.

## 🔒 Privacy & Security Notes

- Review records created by the feedback endpoint do not include the submitting student's ID or name.
- Authentication and role authorization are handled by the Express backend.
- Passwords are hashed with Node.js `scrypt`; they are not stored as plain text.
- The app currently uses demonstration data and a local JSON datastore. The in-memory duplicate-submission limiter is reset when the server process restarts.
- The privacy and security behavior has not been independently audited. Do not enter sensitive personal information or rely on this demo for official complaint handling.

## 🛣️ Future Improvements

- Replace JSON-file storage with a managed database and migrations.
- Persist rate limits and duplicate-submission checks across server restarts.
- Add automated API and end-to-end tests.
- Improve production account provisioning, session revocation, and operational monitoring.
- Add documented backup and recovery procedures.

## 🤝 Contributing

Suggestions and improvements are welcome. You can open an issue to report a bug or propose an enhancement, or submit a pull request with a clear description of the change.

## 📄 License

No license file is currently included in this repository. Unless a license is added, the project should be treated as having no explicit open-source reuse permission.

---

<p align="center">Made with care to make everyday mess feedback more organized. 🍽️</p>
