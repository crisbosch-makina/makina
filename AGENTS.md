# Makina design system: agent instructions

Makina is a shadcn-based design system with AI interaction patterns. Read this file before generating any UI.

## Structure
- `packages/ui` is the design system (`@makina/ui`): tokens in `src/styles.css`, components in `src/components`.
- `apps/prototypes` is where screens are assembled. It may only import from `@makina/ui`.

## Rules
1. Use only components from `@makina/ui/components/*`. If one is missing, add it to `packages/ui` first, then use it.
2. Never hardcode colors, radii or spacing values. Use token classes (`bg-primary`, `text-muted-foreground`, `rounded-lg`) backed by CSS variables in `styles.css`.
3. Merge classes with `cn()` from `@makina/ui/lib/utils`.
4. Every component supports light and dark mode through the token variables. Never branch on theme in component code.
5. New components follow the shadcn pattern: a plain function component, `data-slot` attribute, `cva` for variants, forwarded props.
6. Add new shadcn components with `pnpm dlx shadcn@latest add <name>` run inside `packages/ui`.

## AI interaction patterns
Built: `streaming-response`, `approval-request` (usage docs in `docs/`, demo in `apps/prototypes`).
Planned: tool-call state, confidence indicator, agent status.
Each pattern gets a component, a usage doc in `docs/`, and a prototype example. Components are presentational and controlled by the parent. Always show the exact action an agent will take before asking for approval.

## Before finishing
Run `pnpm typecheck` and `pnpm build`. Both must pass.
