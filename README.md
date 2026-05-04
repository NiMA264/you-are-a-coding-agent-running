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

## Deployment Platforms

### GitHub connection (both platforms)

1. Push branch and merge to `main` first.
2. In Vercel and Railway, create a new project/service from GitHub.
3. Select this repository.
4. Keep automatic deploys enabled for `main`.
5. Enable preview deployments for pull requests/branches.

### Vercel setup (`apps/web`)

Repository config:

- Root Directory: `apps/web`
- Install Command: `pnpm install --frozen-lockfile`
- Build Command: `pnpm --filter @nima/web build`
- Output Directory: `dist`

In-repo config:

- [apps/web/vercel.json](C:/Users/49159/Documents/Codex/2026-05-04/you-are-a-coding-agent-running/apps/web/vercel.json)
  - `version: 2`
  - `outputDirectory: dist`
  - clean URL behavior enabled

Environment variables:

- No production secret is required for the current static placeholder.
- Optional local variable: `WEB_PORT` (default `3000`) for `start` behavior.

Production vs preview:

- Production deployment comes from `main`.
- Preview deployments are created per PR/branch automatically in Vercel.

### Railway setup (`apps/api`)

Repository config:

- Root Directory: `apps/api`
- Build Command: `pnpm --filter @nima/api build`
- Start Command: `pnpm --filter @nima/api start`

In-repo config:

- [apps/api/railway.json](C:/Users/49159/Documents/Codex/2026-05-04/you-are-a-coding-agent-running/apps/api/railway.json)
  - Defines build/start commands
  - No secrets included

Environment variables:

- `PORT` is runtime-based and should be provided by Railway.
- Do not commit secrets. Add future secrets only in Railway Variables.

Production vs preview:

- Production deployment should track `main`.
- Preview deployments can be enabled per branch/PR in Railway project settings.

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
