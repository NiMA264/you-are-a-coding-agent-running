# NiMa CODE YZ Monorepo

Production-ready TypeScript/Node.js monorepo using pnpm workspaces, Turborepo, Changesets, Vitest, ESLint, Prettier, and TypeScript.

## Structure

- `apps/web`: deployable static web placeholder
- `apps/api`: deployable Node.js API (`GET /`, `GET /health`)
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

## Local app commands

Web:

```bash
pnpm --filter @nima/web dev
pnpm --filter @nima/web build
pnpm --filter @nima/web start
```

API:

```bash
pnpm --filter @nima/api dev
pnpm --filter @nima/api build
pnpm --filter @nima/api start
```

## Deployment

### Vercel (`apps/web`)

- Create project from this GitHub repository.
- Set root directory to `apps/web`.
- Install command: `pnpm install --frozen-lockfile`
- Build command: `pnpm --filter @nima/web build`
- Output directory: `dist`

Environment variables:

- `WEB_PORT` (optional for local/start behavior; default is `3000`)

Preview behavior:

- Each PR gets an isolated preview deployment in Vercel.

### Railway (`apps/api`)

- Create service from this GitHub repository.
- Set root directory to `apps/api`.
- Start command: `pnpm --filter @nima/api start`
- Build command: `pnpm --filter @nima/api build`

Environment variables:

- `PORT` (Railway usually injects this automatically)
- Any future app secrets should be set in Railway variables, never committed.

Preview behavior:

- Railway can create preview environments per branch/PR depending on project settings.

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
