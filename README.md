# 🍽️ Mess Meter

**Your Voice. Your Food. Your Mess.**

Mess Meter is a web-based mess feedback and management platform designed to make everyday food feedback easier to share and manage. Students can review meals and raise concerns, while managers and creators can monitor feedback and manage mess operations through dedicated portals.

<p align="center">
  <a href="https://mess-meter.onrender.com"><strong>🌐 Open Mess Meter</strong></a>
</p>

<p align="center">
  <a href="https://github.com/NupurSaha000/mess-meter"><strong>💻 Source Code</strong></a>
</p>

## ✨ Features

### 🎓 Student Portal
- View breakfast, lunch, and dinner menus.
- Rate meals and share feedback with optional comments and tags.
- Submit complaints about food quality, hygiene, cleanliness, and more.

### 🧑‍🍳 Manager Portal
- Review student feedback and meal ratings.
- View complaints and mark them as resolved.
- Monitor feedback and meal information.

### 🛡️ Creator Portal
- View dashboard summaries for users, menus, reviews, and ratings.
- Manage student and manager accounts.
- Add or update menus and platform settings.

### 🎨 User Experience
- Responsive design for desktop and mobile.
- Light and dark themes.
- Role-based dashboards and navigation.

## 🧰 Tech Stack

- **Frontend:** React, Vite, CSS
- **Backend:** Node.js, Express
- **Icons:** lucide-react
- **Authentication:** Signed bearer tokens
- **Password hashing:** Node.js scrypt
- **Data storage:** Local JSON file
- **Deployment:** Render
- **CI:** GitHub Actions

## 🗂️ Project Structure

```text
mess-meter/
├── .github/workflows/   # Build workflow
├── src/
│   ├── main.jsx         # React app and portals
│   └── styles.css       # App styling
├── .env.example         # Example environment variables
├── index.html           # Vite entry point
├── package.json         # Dependencies and scripts
├── render.yaml          # Render deployment settings
├── server.js            # Express backend
└── vite.config.js       # Vite configuration
```

## 🚀 Run Locally

**Prerequisites:** Node.js 20+ and npm.

1. Clone the repository and enter the project folder:

   ```bash
   git clone https://github.com/NupurSaha000/mess-meter.git
   cd mess-meter
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create your environment file:

   ```bash
   cp .env.example .env
   ```

   Set a unique `SESSION_SECRET` in `.env`. Keep this file private and never commit real secrets.

4. Start the backend:

   ```bash
   npm run api
   ```

5. In a second terminal, start the frontend:

   ```bash
   npm run dev
   ```

   Open the local URL shown by Vite (usually `http://localhost:5173`).

To create and run a production build locally:

```bash
npm run build
npm start
```

## ☁️ Deployment

The project includes a `render.yaml` configuration for deployment on Render. The live application is available at:

**https://mess-meter.onrender.com**

> **Note:** The current backend stores data in a local JSON file. Render's free service uses an ephemeral filesystem, so stored changes may not survive restarts or redeployments. This version is best treated as a demonstration. A production deployment should use persistent database storage and appropriate backups.

## 🔒 Security & Project Status

- Passwords are hashed rather than stored as plain text.
- Authentication and role permissions are handled by the backend.
- The application currently uses demonstration data and has not undergone an independent security audit.
- Avoid entering sensitive personal information or relying on this demo for official complaint handling.

## 🧪 Build Checks

GitHub Actions runs checks on pushes and pull requests to the `main` branch. The workflow installs dependencies, builds the frontend, and checks the backend JavaScript syntax.

## 🛣️ Future Improvements

- Move from JSON-file storage to a persistent database.
- Add automated tests for key user flows.
- Improve production monitoring, backups, and account management.

## 🤝 Contributing

Ideas and improvements are welcome! Open an issue to report a bug or suggest a feature, or submit a pull request with a clear description of your changes.

## 📄 License

No license file is currently included in this repository, so no explicit open-source reuse permission is granted.

---

<p align="center">Made with care to make everyday mess feedback more organized. 🍽️</p>
