# LEE SMART GAMES
Online games (Niger Whot, Connect Four) played for virtual Game Points (GP). GP has no cash value and cannot be bought or withdrawn.
Requirements: Node.js 20+, PostgreSQL 15+.

    npm install
    cp .env.example .env.local          # fill in DATABASE_URL and AUTH_SECRET
    npm run migrate                     # applies db/schema.sql and db/migrations/*.sql once each
    npm run dev                         # http://localhost:3000
    npm run lint                        # TypeScript check
    TEST_DATABASE_URL=postgres://... npm test
    npm run build && npm start

Guides: `docs/FEATURES.md` (what players can do, and the rules behind it), `docs/ADMIN.md`, `docs/DEPLOYMENT.md`, `docs/TESTING.md`.
Add a game to the catalogue by editing `lib/games.ts` and plugging an engine into `ENGINES` in `lib/matches.ts`.
