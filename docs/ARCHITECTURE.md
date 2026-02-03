# Architecture

## Frontend
- Next.js App Router
- TypeScript (strict)
- Tailwind CSS
- ESLint + Prettier

## Data Flow
- UI components call `lib/api.ts`
- API layer returns mocked responses
- Job status is polled via `useJobStatus`

## Monorepo
- `apps/web`: web application
- `packages/shared`: shared types/schemas (placeholder)
