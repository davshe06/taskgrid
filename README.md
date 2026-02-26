# TaskGrid

TaskGrid is an original work-management app built with Next.js 15, Prisma/Postgres, Socket.io realtime collaboration, and BullMQ automations.

## Prerequisites

- Docker + Docker Compose
- Node.js 20+

## Local setup

1. Copy env values:
   ```bash
   cp .env.example .env
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start Postgres + Redis:
   ```bash
   docker compose up -d postgres redis
   ```
4. Generate Prisma client, run migrations, and seed data:
   ```bash
   npm run prisma:generate
   npx prisma migrate dev --name init
   npm run prisma:seed
   ```
5. Start app and worker in separate terminals:
   ```bash
   npm run dev
   npm run worker
   ```

## One-command container run

```bash
docker compose up --build
```

This starts `app`, `worker`, `postgres`, and `redis` using the included `Dockerfile`.

## OAuth setup (Google)

Create OAuth credentials in Google Cloud Console and set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in `.env`.

## Realtime implementation

Socket.io events:
- `cell:update` broadcasts inline edits.
- `comment:add` broadcasts comments.

## Automations implementation

BullMQ worker consumes the `automations` queue and persists `AutomationRun` records.

## Testing

- Unit/integration: `npm run test`
- E2E smoke: `npm run test:e2e`
- Type checks: `npm run typecheck`

## GitHub setup checklist

1. Create an empty GitHub repository (e.g. `taskgrid`) and set it as `origin`:
   ```bash
   git remote add origin https://github.com/<your-user>/taskgrid.git
   git push -u origin work
   ```
2. Open a PR from `work` (or `feat/...`) into `main`.
3. Verify the **CI** workflow passes (`typecheck`, `test`, `lint`).
4. Add repository secrets before enabling OAuth in deployed environments:
   - `AUTH_SECRET`
   - `GOOGLE_CLIENT_ID`
   - `GOOGLE_CLIENT_SECRET`
   - (optional mail transport secrets if using email auth in production)

If package install fails in your local network, run the same setup in GitHub Actions or Codespaces where npm registry access is unrestricted.

