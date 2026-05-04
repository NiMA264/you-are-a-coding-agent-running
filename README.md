# NiMa CODE YZ Monorepo

Production-ready TypeScript/Node.js monorepo using pnpm workspaces, Turborepo, Changesets, Vitest, ESLint, Prettier, and TypeScript.

## Structure

- `apps/web`: minimal web app placeholder
- `apps/api`: minimal API app placeholder
- `packages/shared`: shared utilities and tests
- `packages/config`: shared lint/format/TypeScript config assets
- `packages/ui`: UI package placeholder

## Setup

```bash
corepack enable
pnpm install
```

## Usage

```bash
pnpm lint
pnpm test
pnpm build
pnpm typecheck
pnpm format
```

Run all tasks through Turbo (already wired in scripts):

```bash
pnpm build
pnpm lint
pnpm test
```

## Development

- Add code to apps and packages as needed.
- Use workspace dependencies via `workspace:*`.
- Keep shared config in `packages/config`.
- Use Changesets for versioning:

```bash
pnpm changeset
pnpm version-packages
```

## License

License: TBD
