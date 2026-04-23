# OpsCanvas Lite

OpsCanvas Lite is an AI-assisted issue triage platform.

## Current progress

### Day 1
- React frontend scaffolded
- Fastify backend scaffolded
- Worker app scaffolded

### Day 2
- frontend structure cleaned up
- API structure cleaned up
- placeholder tickets route added
- shared packages started

### Day 3
- in-memory ticket data added
- GET /tickets created
- GET /tickets/:id created
- POST /tickets created
- ticket routes moved into separate file

## Apps

- `apps/web` - frontend
- `apps/api` - backend API
- `apps/worker` - background worker

## Packages

- `packages/types` - shared constants and types
- `packages/agent-core` - agent workflow logic