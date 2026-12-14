> 📡 **free trading signals — daily picks** · [open →](https://194-242-56-10.sslip.io/m/gh)

# invest · Investment Research Console (public multi-user · monorepo)

[![CI](https://github.com/Mein-Augenstern/invest/actions/workflows/ci.yml/badge.svg)](https://github.com/Mein-Augenstern/invest/actions/workflows/ci.yml)

> **A management-style product directly accessible on the public internet** (Charter v2.2): three clients (WeChat Mini Program · H5 · PC Web) cover bookkeeping, statistics, valuation, and rule-based discipline signals for funds, stocks, bonds, and wealth-management products.
> **Platform and foundational services (login/membership/gateway/reminders) reuse the star series**; this repo only contains product modules.
> Hard boundaries: no automated order placement, the LLM does not predict price movements, and no investment advice (see docs/prd/charter.md for the charter).

## Public Access

| Client | Address | Login method |
|----|------|----------|
| **PC Investment Research Console** | **https://invest-6eq.pages.dev/** (Cloudflare · HTTPS · main entry) | star member account/password (registration available on the login page) |
| PC backup entry | http://47.92.235.34/ (direct ECS connection; use when the tunnel is down) | Same as above |
| H5 (mobile web) | http://47.92.235.34/h5/ | Same as above (browser); automatic login when opened in WeChat |
| WeChat Mini Program | Trial version | WeChat silent login (in Settings, switch the server to gateway mode `http://47.92.235.34`) |

> Dual entry points run in parallel: Cloudflare pages.dev (HTTPS, API via trycloudflare tunnel, single-point CORS allowlisting + duplicate CORS headers from the gateway consolidated by nginx) and direct ECS IP access (same-origin fallback);
> membership/login are handled by the star platform's foundational services (gateway + membership deployed in the operator's Mac Docker, connected via frp).
> After the tunnel address changes, rebuild and redeploy: see invest-web/README (VITE_API_BASE injection).
> For product positioning and the membership roadmap, see [docs/prd/product.md](docs/prd/product.md) §6.

## Layout

| Directory | Description |
|------|------|
| [docs/](docs/) | Repository-wide docs: charter · PRD · SDD Specs · API contract · architecture overview, etc. |
| [invest-platform/](invest-platform/) | Backend (Python/FastAPI): ledger XIRR, valuation risk, strategy signals, backtesting, OCR; dual-backend data layer (MySQL production / SQLite dev and test); star JWT defense in depth |
| [invest-web/](invest-web/) | **PC Web client (S10)**: Vue3 + TS + Element Plus + ECharts, login + all 13 screens; deployed on Cloudflare Pages |
| [invest-miniapp/](invest-miniapp/) | Frontend (uni-app+Vue3+TS WeChat Mini Program): 13 pages, WeChat login via the star gateway, 401 self-healing |

## Quick Start

```bash
# 后端（CLI 与 Web 平台，缺省 SQLite；INVEST_DB_URL=mysql://… 切 MySQL）
cd invest-platform && uv sync && uv run python -m invest serve   # http://127.0.0.1:8790

# PC Web（vite 代理 /api → ECS；本机联调 INVEST_DEV_API=http://127.0.0.1:8790）
cd ../invest-web && pnpm install && pnpm dev                     # http://localhost:5175

# 微信小程序（开发者工具导入 dist/release/mp-weixin）
cd ../invest-miniapp && pnpm install --dangerously-allow-all-builds && pnpm build:mp-weixin
```

## Request Flow (S11 membership · unified entry)

```
PC / H5 / 小程序 ──▶ http://47.92.235.34/（ECS nginx · 全同源 · 登录限流）
                     ├─ /                    → PC 投研管理台（SPA 静态）
                     ├─ /h5/                 → 移动端 H5
                     ├─ /api/invest/**       → invest :8790（star JWT 鉴权，ECS）
                     └─ /api/auth|member|family|reminder/** → frp 出站隧道
                                                          → Mac star 网关（JWT 签发）
                                                          → 会员/家庭/提醒服务
pulljob / 定时任务（starsite 同语义分布式锁）──▶ 行情源四级兜底
```

> **Public-repo security conventions**: no secrets are hard-coded in the code. Production secrets are injected via `scripts/secrets/*.env` (gitignored) using the container's `--env-file`; star auth injects `INVEST_JWT_SECRET` (consistent with the star platform; length [32,48) bytes); real data is gitignored and kept on the server.

**Architecture and call overview**: [docs/tech/architecture.md](docs/tech/architecture.md)
(including the S11 target topology: star foundational services base)
API contract: [docs/tech/backend/api-contract.md](docs/tech/backend/api-contract.md)

## History

This repo was created by merging invest-platform/ and invest-miniapp/ from ai-journey via subtree; in 2026-11, invest-web/ (S10 PC client) was added. Full history is traceable via `git log`.

---

### 📡 Daily signals

- free trading signals — daily picks → https://194-242-56-10.sslip.io/m/gh
- [Get the picks →](https://194-242-56-10.sslip.io/m/gh)
