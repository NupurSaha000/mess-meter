# Mess Meter

## Project Overview

Mess Meter is a web-based management platform that streamlines mess operations through dedicated interfaces for students, managers, and creators, enabling efficient coordination and organized management.

Responsive React/Vite demonstration application with an Express API, role-based sessions, scrypt password hashing, and a JSON-file demo data store.

## Local development

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Run `npm run api` in one terminal.
4. Run `npm run dev` in another terminal and open the Vite URL.

## Demonstration accounts

All seeded accounts use the demonstration password `demo1234`. Do not reuse these credentials outside a demo.

| Role | ID | Name |
|---|---|---|
| Student | `STU001` | Ananya Verma |
| Manager | `MGR001` | Rajesh Iyer |
| Creator | `CRT001` | Alex Morgan |

## Render deployment

The included `render.yaml` configures a free Node web service. It builds the Vite frontend and starts Express, which serves the API and `dist/`. Set `SESSION_SECRET` to a long random secret in the Render environment. The service health endpoint is `/api/health`.

**Demo-only storage warning:** This app stores data in a local JSON file. Render's free web service has an ephemeral filesystem, so user changes and submitted reviews can be lost after a restart or redeploy. Use this deployment only for a temporary demonstration with fictional data.

## Scope and limitations

This is a demonstration product, not a production hostel platform. It includes a Creator Console, student feedback flow, manager view, sample data, and role-checked API routes. Review entries do not include student names or account IDs. However, duplicate-submission tracking is in-memory and resets on server restart; the JSON file is not suitable for concurrent or multi-instance production use.

Before real deployment, migrate to PostgreSQL, implement durable duplicate-submission/rate-limit controls, add account recovery and audit logging, configure backups/monitoring, and complete security and end-to-end testing. Do not enter real student personal information or real passwords.
