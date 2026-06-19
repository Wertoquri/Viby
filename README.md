# Viby

Viby is a bilingual music-library web application with uploads, search, genres, favorites, playlists and a persistent audio player. It is a compact example of a media-heavy React interface backed by an Express API and SQLite.

## Client demo

```bash
docker compose up --build
```

Open http://localhost:5173. The first start creates a license-safe generated audio sample and a demo playlist; no copyrighted media is distributed with the repository.

## Demo walkthrough

1. Play the generated track and use progress and volume controls.
2. Search and filter the library.
3. Toggle favorites and create a playlist.
4. Upload an MP3 with cover art.
5. Switch between Ukrainian and English.

## Architecture

```text
React 19 + Material UI
          | HTTP
Express 5 + Multer
          |
SQLite + local media volume
```

## Local development

Requires Node.js 22+ because the backend uses `node:sqlite`.

```bash
cp .env.example .env
npm ci
npm run dev
```

Frontend: http://localhost:5173. API: http://localhost:4000. Health: http://localhost:4000/api/health.

## Quality checks

```bash
npm test
npm run build
docker compose config
```

GitHub Actions runs these checks for every pull request and push to `main`.

## Production notes

- Persist `/app/data` and `/app/uploads` volumes.
- Restrict upload size and accepted media types for public deployments.
- Put authentication and object storage in front of multi-user deployments.
- Set `DEMO_SEED=false` outside demonstrations.

MIT licensed.
