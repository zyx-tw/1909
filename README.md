<div align="center">

<h1>1909</h1>

<p><strong>A private shared-expense dashboard for three flatmates, at 1909.zyx.tw.</strong></p>

[![CI](https://img.shields.io/github/actions/workflow/status/zyx-tw/1909/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/zyx-tw/1909/actions)
[![Live](https://img.shields.io/badge/live-1909.zyx.tw-000000?style=flat-square)](https://1909.zyx.tw)
[![License](https://img.shields.io/github/license/zyx-tw/1909?style=flat-square)](LICENSE)

**English** | [繁體中文](README.zh-TW.md) | [简体中文](README.zh-CN.md)

</div>

Each flatmate signs in with Google, adds what they paid, and sees who owes whom. Only the emails in the members table can sign in.

## Features

- **Add an expense**: a title and an amount, recorded under your name.
- **See the balance**: the summary shows what each flatmate paid and owes.
- **Settle up**: mark an expense as settled, or edit and delete it.
- **Keep it private**: Google sign-in, limited to the emails in `app_1909.members`.

## Quick start

Open [1909.zyx.tw](https://1909.zyx.tw).

To run it locally:

```sh
bun install
cp .env.example .env.local   # set DATABASE_URL and the auth keys
psql "$DATABASE_URL" -f db/schema.sql -f db/auth.sql
bun run dev
```

The page opens at `http://localhost:3000`.

## Configuration

| Key | Sets | Default |
|-----|------|---------|
| `DATABASE_URL` | Pooled Postgres URL with the `app_1909` schema | required |
| `BETTER_AUTH_SECRET` | Session signing key (`openssl rand -base64 32`) | required |
| `BETTER_AUTH_URL` | Public URL of the app | `http://localhost:3000` |
| `GOOGLE_CLIENT_ID` | Google OAuth client | required |
| `GOOGLE_CLIENT_SECRET` | Google OAuth secret. Redirect URI: `<BETTER_AUTH_URL>/api/auth/callback/google` | required |
| `APP_1909_BIND` | Address and port that the web container binds to | `127.0.0.1:3000` |
| `APP_1909_VERSION` | Image tag that `compose.yaml` runs | `latest` |

## How it works

```mermaid
flowchart LR
  A[Browser] --> B[Better Auth + Google] --> C[Next.js server actions] --> D[(Postgres app_1909)]
```

Better Auth signs a flatmate in with Google and compares the email with `app_1909.members`. Server actions in `app/actions.ts` look up the member again and write `app_1909.expenses`. The database URL, the auth secret and the Google secret live in `.env` on the host.

## For AI agents

Facts for coding agents and LLM tools. The rules for changing the code are in [AGENTS.md](AGENTS.md).

- **Summary**: Next.js shared-expense dashboard for three flatmates, with Google sign-in and Postgres.
- **Type**: web
- **Interfaces**: HTTP `https://1909.zyx.tw`, Better Auth at `/api/auth`
- **Install**: `bun install`
- **Run**: `bun run dev`
- **Verify**: `curl -s -o /dev/null -w '%{http_code}\n' http://localhost:3000/auth/login` prints `200`
- **Config**: `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `APP_1909_BIND`, `APP_1909_VERSION`, `OTEL_EXPORTER_OTLP_ENDPOINT`, `OTEL_EXPORTER_OTLP_HEADERS`, `OTEL_SERVICE_NAME`
- **Secrets**: `DATABASE_URL`, `BETTER_AUTH_SECRET`, `GOOGLE_CLIENT_SECRET` and the OTLP headers, in `.env` on the host
- **Limits**: the table has no row-level security, so the server actions look up the member. Amounts are whole numbers.

## Development

```sh
git clone https://github.com/zyx-tw/1909 && cd 1909
bun install
bun run typecheck && bun run lint && bun run format:check
```

CI runs the typecheck, lint and Prettier, builds the image and smoke-tests it. A merge to main deploys the image.

## License

[MIT](LICENSE)
