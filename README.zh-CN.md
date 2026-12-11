<!-- 翻译自 README.md(2026-12-11 版)。只翻 "For AI agents" 以上的章节，英文版更新时一起改。 -->

<div align="center">

<h1>1909</h1>

<p><strong>3 位室友共用的记帐页，在 1909.zyx.tw。</strong></p>

[![CI](https://img.shields.io/github/actions/workflow/status/zyx-tw/1909/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/zyx-tw/1909/actions)
[![Live](https://img.shields.io/badge/live-1909.zyx.tw-000000?style=flat-square)](https://1909.zyx.tw)
[![License](https://img.shields.io/github/license/zyx-tw/1909?style=flat-square)](LICENSE)

[English](README.md) | [繁體中文](README.zh-TW.md) | **简体中文**

</div>

每位室友用 Google 登录，记下自己付的钱，就能看到谁欠谁。只有成员表里的信箱能登录。

## 功能

- **添加支出**：填名称与金额，记在自己名下。
- **看余额**：摘要列出每位室友付了多少、欠多少。
- **结清**：把支出标成已结清，或编辑、删除。
- **只给成员看**：Google 登录，只限 `app_1909.members` 里的信箱。

## 快速开始

打开 [1909.zyx.tw](https://1909.zyx.tw)。

在本机运行：

```sh
bun install
cp .env.example .env.local   # 设置 DATABASE_URL 与登录用的 key
psql "$DATABASE_URL" -f db/schema.sql -f db/auth.sql
bun run dev
```

页面开在 `http://localhost:3000`。

## 设置

| 参数 | 作用 | 预设 |
|------|------|------|
| `DATABASE_URL` | 有 `app_1909` schema 的 Postgres 连接网址(pooled) | 必填 |
| `BETTER_AUTH_SECRET` | 签 session 的 key(`openssl rand -base64 32`) | 必填 |
| `BETTER_AUTH_URL` | app 的公开网址 | `http://localhost:3000` |
| `GOOGLE_CLIENT_ID` | Google OAuth client | 必填 |
| `GOOGLE_CLIENT_SECRET` | Google OAuth secret。Redirect URI：`<BETTER_AUTH_URL>/api/auth/callback/google` | 必填 |
| `APP_1909_BIND` | web 容器绑定的地址与 port | `127.0.0.1:3000` |
| `APP_1909_VERSION` | `compose.yaml` 运行的映像 tag | `latest` |

## 运作方式

```mermaid
flowchart LR
  A[Browser] --> B[Better Auth + Google] --> C[Next.js server actions] --> D[(Postgres app_1909)]
```

Better Auth 用 Google 登录室友，再比对 `app_1909.members` 的信箱。`app/actions.ts` 的 server action 再检查一次成员，才写入 `app_1909.expenses`。数据库网址、登录 secret 与 Google secret 放在主机的 `.env`。

## 其他

给 AI agent 的结构化信息与开发说明在[英文版](README.md#for-ai-agents)。

## 授权

[MIT](LICENSE)
