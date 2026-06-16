Netlify deployment notes
========================

Summary
-------
This project uses a React/Vite frontend and previously had an Express backend. Netlify cannot run a persistent Express server — convert API routes to Netlify Functions and use Netlify Database (managed Postgres) for persistent storage.

What I changed
--------------
- Added [netlify.toml](netlify.toml) to build `frontend/` and map `/api/*` to functions.
- Updated the frontend to POST to `/api/book-appointment` (see [frontend/src/App.jsx](frontend/src/App.jsx)).
- Added a placeholder Netlify Function at [netlify/functions/book-appointment.js](netlify/functions/book-appointment.js) which accepts POST requests and returns the appointment payload.

Next steps to enable persistent storage
--------------------------------------
1. Provision a Netlify Database (managed Postgres) from your Netlify dashboard.
2. Set the connection URL as an environment variable (for example `NETLIFY_DATABASE_URL`) for your site.
3. Install `@netlify/database` or configure Drizzle ORM in the repo and update `netlify/functions/book-appointment.js` to insert records into Postgres.

Quick deploy commands (local tests)
----------------------------------
To build the frontend locally:

```bash
npm --prefix frontend run build
```

To run the Netlify Function locally you can use the Netlify CLI (install via `npm i -g netlify-cli`), then from the repo root:

```bash
netlify dev
```

This will serve the frontend and the functions locally so you can test the full flow.

Database setup (Netlify Database / Postgres)
-------------------------------------------
1. In your Netlify site dashboard, provision a Database (Managed Postgres) from the "Database" section.
2. After creation, copy the connection URL (it will look like `postgres://...`).
3. In Netlify UI go to "Site settings → Build & deploy → Environment -> Environment variables" and add:

	- `NETLIFY_DATABASE_URL` = your Postgres connection URL

4. The included function `netlify/functions/book-appointment.js` will use this variable to connect and will create a minimal `appointments` table automatically on first run.

Local testing with a local Postgres database
--------------------------------------------
- If you prefer to test locally with Postgres, install Postgres and add a `.env` file at the repo root with:

```
DATABASE_URL=postgres://USER:PASS@HOST:PORT/DBNAME
```

- Install dependencies at repo root (we added `pg` and `dotenv`):

```bash
npm install
```

- Run Netlify dev to test functions and frontend together:

```bash
netlify dev
```

The function will read `DATABASE_URL` locally (or `NETLIFY_DATABASE_URL` in production) and insert appointment records into the `appointments` table.

CI / Automatic deploy via GitHub Actions
--------------------------------------
You can enable automatic builds and deploys using the included GitHub Actions workflow at `.github/workflows/netlify-deploy.yml`.

1. In your repo, go to **Settings → Secrets and variables → Actions** and add two repository secrets:
	- `NETLIFY_AUTH_TOKEN` — create a personal access token from Netlify (User settings → Applications → Personal access tokens).
	- `NETLIFY_SITE_ID` — available in your Netlify site settings (Site details).

2. Push to the `main` (or `master`) branch. The workflow will:
	- install dependencies,
	- build the frontend, and
	- deploy `frontend/dist` to Netlify when both secrets are present.

If you prefer to trigger manual deploys, skip adding the secrets and the workflow will only build and skip deployment.
