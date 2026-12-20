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
