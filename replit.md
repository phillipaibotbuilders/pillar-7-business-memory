# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### Business Memory (Pillar 7 — Knowledge)
- **Artifact**: `artifacts/pillar-7-knowledge` — React + Vite frontend, dark-mode only
- **Preview path**: `/`
- **Purpose**: Manual-first operating memory system for how a business remembers, repeats, and trains its way of working

Three core data objects:
1. **Process Notes** — documented ways of working for repeatable tasks
2. **Training Guides** — checklists and guides for onboarding and role training
3. **Operating Rules** — standing rules that govern how the business conducts itself

Key screens:
- First-use onboarding screen (shown when all counts are 0)
- Main board with tabs: Process Notes | Training Guides | Operating Rules
- Create / Detail / Edit views for all three objects
- Completion bridge shown after successful create
- Connection footer on all main views

**No AI, no file storage, no chatbot, no automation. Manual-first and deliberate.**

### API Server
- **Artifact**: `artifacts/api-server`
- Routes: `/api/process-notes`, `/api/training-guides`, `/api/operating-rules`, `/api/summary`

### Database Schema
- `lib/db/src/schema/processNotes.ts` — process_notes table
- `lib/db/src/schema/trainingGuides.ts` — training_guides table
- `lib/db/src/schema/operatingRules.ts` — operating_rules table
