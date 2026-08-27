# SingEasy

A simple song-practice list app. Add songs to your setlist, mark the ones
you've practiced, and remove the ones you're done with.

It's a small full-stack starter:

- **client/** — Vite + React + TypeScript single-page app (dev server on port `5173`).
- **server/** — Express JSON API (port `3001`) with file-backed persistence.

## Getting started

Requires Node.js 22+.

```bash
npm install        # install all workspaces
npm run dev        # start API (3001) and web app (5173) together
```

Then open http://localhost:5173.

The Vite dev server proxies `/api/*` requests to the Express server, so the two
run together seamlessly in development.

## Useful commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Run the API and web client together |
| `npm run dev:server` | Run only the Express API (with `--watch`) |
| `npm run dev:client` | Run only the Vite dev server |
| `npm run build` | Type-check and build the client for production |
| `npm run typecheck` | Type-check the client |
| `npm run lint` | Lint the client |
| `npm run start:server` | Run the API without file watching |

## API

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check |
| `GET` | `/api/songs` | List songs |
| `POST` | `/api/songs` | Add a song (`{ title, artist }`) |
| `PATCH` | `/api/songs/:id` | Toggle practiced (`{ practiced }`) |
| `DELETE` | `/api/songs/:id` | Remove a song |

Songs are stored in `server/data/songs.json`, which is created and seeded on
first run.

## Cloud Agent environment

`.cursor/environment.json` configures the Cursor Cloud Agent environment: it runs
`npm install`, then starts the `api` and `web` dev servers in separate terminals,
exposing ports `3001` and `5173`.
