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

## Releases (Changesets)

Automates versioning by opening a `Version Packages` PR based on changesets.

Release flow:

1. Create feature PR with a changeset:

```bash
pnpm changeset
```

2. Merge the feature PR into `main`.
3. Release workflow opens or updates the `Version Packages` PR.
4. Merge `Version Packages` PR to apply version bumps and changelog updates.

Behavior notes:

- If no changesets are present, the workflow performs no versioning action.
- Publishing to npm is inactive unless `NPM_TOKEN` is configured in repository secrets.

Available scripts:

```bash
pnpm changeset
pnpm version
pnpm release
```

## License

License: TBD
