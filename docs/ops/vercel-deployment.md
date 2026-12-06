# Vercel deployment

## Project

| Field             | Value                                                             |
| ----------------- | ----------------------------------------------------------------- |
| Vercel project    | `happy-people`                                                    |
| Project ID        | `prj_kQKzcH6R6w7ozaJeJ2p3ZLXen4WD`                                |
| Team              | `kuzminklk-projects` (`team_eKHdlzyIpIXyna81thEhuUi0`)            |
| Framework         | Next.js (auto-detected)                                           |
| Production branch | `main`                                                            |
| Repository        | https://github.com/kuzminklk/happy-people (`repoId` `1485236208`) |
| Production domain | https://happy-people-khaki.vercel.app                             |

The project was created via the Composio **Vercel** MCP toolkit (`VERCEL_CREATE_PROJECT2`) and linked to the GitHub repository. Deployments are triggered via `VERCEL_CREATE_NEW_DEPLOYMENT` from `main` (`repoId` `1485236208`).

## Deployment history

| Date       | Deployment                         | Result                                                                       |
| ---------- | ---------------------------------- | ---------------------------------------------------------------------------- |
| 2026-12-06 | `dpl_7UBXYd7W6xSBdDb6nzVuBmDBPYGd` | Initial production `READY`, aliased to https://happy-people-khaki.vercel.app |

## Required configuration

- Build command: `pnpm build` (default).
- Install command: `pnpm install` (default).
- Output: `.next` (default).
- Environment: `NEXT_PUBLIC_SITE_URL=https://happy-people-khaki.vercel.app` (`production` and `preview`) so canonical URLs, `sitemap.xml`, `robots.txt`, Open Graph, and JSON-LD point to the live domain.
- `pnpm-workspace.yaml` sets `verifyDepsBeforeRun: false` and `allowBuilds: false` for `sharp`, `@swc/core`, and `@parcel/watcher` so pnpm 11 skips prebuilt optional install scripts cleanly on Vercel.

## Deploy manually

1. Push `main` to GitHub (`git push origin main`).
2. Trigger `VERCEL_CREATE_NEW_DEPLOYMENT` for `project: prj_kQKzcH6R6w7ozaJeJ2p3ZLXen4WD` with `gitSource: { type: "github", repoId: "1485236208", ref: "main" }` and `target: "production"`.
3. Poll `VERCEL_GET_DEPLOYMENT` until `readyState` is `READY`.

## Rollback

1. List deployments with `VERCEL_GET_DEPLOYMENTS` for `prj_kQKzcH6R6w7ozaJeJ2p3ZLXen4WD`.
2. Re-deploy the last `READY` `deploymentId` or commit SHA via `VERCEL_CREATE_NEW_DEPLOYMENT`.
