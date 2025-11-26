# LinkedIn Ads Automation

Spin up a realistic LinkedIn campaign automation stack composed of a typed Node/Express orchestrator and a polished Next.js front-end. Feed it a project name and website URL, pick an objective, and the workflow mirrors LinkedIn Marketing API semantics to return a campaign draft you can later promote to production.

## Project Structure

- `backend/` – Express + TypeScript API that validates payloads, simulates campaign creation, and exposes `/api/campaigns`.
- `frontend/` – Next.js 14 app router UI with a guided brief form and live campaign preview.

## Getting Started

### Prerequisites

- Node 20+
- pnpm, npm, or yarn (examples use `pnpm`)

### Backend

```bash
cd backend
pnpm install
pnpm dev
```

Environment variables (defaults are sandbox placeholders):

```
PORT=4000
LINKEDIN_CLIENT_ID=your-client-id
LINKEDIN_CLIENT_SECRET=your-secret
LINKEDIN_ACCESS_TOKEN=your-access-token
LINKEDIN_API_BASE_URL=https://api.linkedin.com/v2/marketing
```

The API exposes:

- `GET /health` – uptime probe
- `POST /api/campaigns` – accepts `{ projectName, websiteUrl, objective, dailyBudget, audiencePersona }` and returns a LinkedIn-style campaign draft.

### Frontend

```bash
cd frontend
pnpm install
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000 pnpm dev
```

Open http://localhost:3000 to access the automation workspace. Submitting the form will call the backend and render the generated campaign shell (ID, headline, copy, status).

## Deployment Notes

- Both apps are framework-standard builds (`pnpm build && pnpm start`).
- Backend logging uses Winston with environment-aware log levels.
- Input validation happens via Zod, ensuring payload parity with LinkedIn objectives.
- Swap the simulated service in `backend/src/services/linkedinService.ts` with real LinkedIn Marketing API calls when credentials are ready.

## Scripts

- Backend: `pnpm dev`, `pnpm build`, `pnpm start`
- Frontend: `pnpm dev`, `pnpm build`, `pnpm start`

## License

MIT


