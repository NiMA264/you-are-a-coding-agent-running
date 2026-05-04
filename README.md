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

1. Create a changeset in feature branches:

```bash
pnpm changeset
```

2. Merge changesets to `main`.
3. On push to `main`, GitHub Actions workflow `.github/workflows/release.yml` automatically opens or updates a `Version Packages` PR.
4. Merging the `Version Packages` PR applies version bumps and changelog updates.

Notes:

- Publishing to npm is not active unless `NPM_TOKEN` is configured in repository secrets.
- Required scripts are available:

```bash
pnpm changeset
pnpm version
pnpm release
```

## License

License: TBD
