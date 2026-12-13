# Makina

An open, agent-readable design system built on shadcn/ui, with AI interaction patterns.

```
packages/ui          @makina/ui: tokens + components
apps/prototypes      Vite sandbox that consumes @makina/ui
docs/                principles and usage docs
AGENTS.md            rules for AI agents working in this repo
```

## Develop
```
pnpm install
pnpm dev          # prototypes at http://localhost:5173
pnpm typecheck
pnpm build
```

## Add a shadcn component
```
cd packages/ui
pnpm dlx shadcn@latest add dialog
```
