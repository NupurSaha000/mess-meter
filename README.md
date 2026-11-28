# Mess Meter

Responsive React/Vite creator console with an Express API, server-side role checks, scrypt password hashing, HMAC-signed sessions, and JSON-file persistence.

## Local development

1. Install Node.js 20+.
2. Run `npm install`.
3. In terminal 1 run `npm run api`.
4. In terminal 2 run `npm run dev` and open the Vite URL.

Demo creator credentials (for demonstration only):

- ID: `CRT001`
- Name: `Alex Morgan`
- Password: `demo1234`

The other sample accounts are seeded for the wider hostel workflow, but this build currently exposes the Creator Console only.

## Production deployment (Render)

The included `render.yaml` builds the Vite frontend and starts Express, which serves both the API and `dist/`. The free Render web service does not include a persistent disk, so JSON demo data can be lost when the service restarts or redeploys. Render generates `SESSION_SECRET`; keep it private and do not commit secrets.

## Important limitations

This is a single-instance demonstration backend using a JSON file, not a production-grade multi-instance database. Before a real hostel launch, migrate to PostgreSQL, add backups, login rate limiting, audit logs, email-based password recovery, and operational monitoring. Review records are seeded anonymous examples; there is not yet a student review-submission portal. Student and manager portals are not included in this Creator Console build. Do not enter real student data or deploy for real use without a security review.
