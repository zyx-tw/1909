# 1909

One Next.js app: A private shared-expense dashboard for three flatmates. Read [README.md](README.md) first.

## Layout

- `app/`: the pages and routes.
- `components/`, `lib/`, `hooks/`, `styles/`, `fonts/`: the app's own code and the parts of the zyx.tw design system it uses, copied from ui.zyx.tw. Take new design-system parts from the registry (`bunx shadcn@latest add @zyx/<name>`).
- `lib/otel/`: traces and logs to Sensorium.

## Rules

- In Loki's environment the MacBook is for editing and git only. Run `bun install`, the checks and the build on `ssh sandbox` in a login shell (`bash -lc`).
- Repository documents and code comments are English.

## Patched dependencies

`patches/` holds `bun patch` files, applied by `bun install`.

- `@better-auth/core`: a refused request (4xx) no longer marks its span as an error; 5xx and exceptions still do. When you upgrade better-auth, make the patch again for the new version. `lib/otel/auth-spans.test.ts` fails without it.

## Deploy

A merge to main deploys itself: `release.yml` calls the shared `ship.yml` with `target: land`, and carrel-deployd on VM 117 runs `deploy/carrel-start.sh` against `/opt/1909`. Wait for it with `golem-watch zyx-tw/1909 <sha>`.
