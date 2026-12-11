<!-- 翻譯自 README.md(2026-12-11 版)。只翻 "For AI agents" 以上的章節，英文版更新時一起改。 -->

<div align="center">

<h1>1909</h1>

<p><strong>3 位室友共用的記帳頁，在 1909.zyx.tw。</strong></p>

[![CI](https://img.shields.io/github/actions/workflow/status/zyx-tw/1909/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/zyx-tw/1909/actions)
[![Live](https://img.shields.io/badge/live-1909.zyx.tw-000000?style=flat-square)](https://1909.zyx.tw)
[![License](https://img.shields.io/github/license/zyx-tw/1909?style=flat-square)](LICENSE)

[English](README.md) | **繁體中文** | [简体中文](README.zh-CN.md)

</div>

每位室友用 Google 登入，記下自己付的錢，就能看到誰欠誰。只有成員表裡的信箱能登入。

## 功能

- **新增支出**：填名稱與金額，記在自己名下。
- **看餘額**：摘要列出每位室友付了多少、欠多少。
- **結清**：把支出標成已結清，或編輯、刪除。
- **只給成員看**：Google 登入，只限 `app_1909.members` 裡的信箱。

## 快速開始

打開 [1909.zyx.tw](https://1909.zyx.tw)。

在本機執行：

```sh
bun install
cp .env.example .env.local   # 設定 DATABASE_URL 與登入用的 key
psql "$DATABASE_URL" -f db/schema.sql -f db/auth.sql
bun run dev
```

頁面開在 `http://localhost:3000`。

## 設定

| 參數 | 作用 | 預設 |
|------|------|------|
| `DATABASE_URL` | 有 `app_1909` schema 的 Postgres 連線網址(pooled) | 必填 |
| `BETTER_AUTH_SECRET` | 簽 session 的 key(`openssl rand -base64 32`) | 必填 |
| `BETTER_AUTH_URL` | app 的公開網址 | `http://localhost:3000` |
| `GOOGLE_CLIENT_ID` | Google OAuth client | 必填 |
| `GOOGLE_CLIENT_SECRET` | Google OAuth secret。Redirect URI：`<BETTER_AUTH_URL>/api/auth/callback/google` | 必填 |
| `APP_1909_BIND` | web 容器綁定的位址與 port | `127.0.0.1:3000` |
| `APP_1909_VERSION` | `compose.yaml` 執行的映像 tag | `latest` |

## 運作方式

```mermaid
flowchart LR
  A[Browser] --> B[Better Auth + Google] --> C[Next.js server actions] --> D[(Postgres app_1909)]
```

Better Auth 用 Google 登入室友，再比對 `app_1909.members` 的信箱。`app/actions.ts` 的 server action 再檢查一次成員，才寫入 `app_1909.expenses`。資料庫網址、登入 secret 與 Google secret 放在主機的 `.env`。

## 其他

給 AI agent 的結構化資訊與開發說明在[英文版](README.md#for-ai-agents)。

## 授權

[MIT](LICENSE)
