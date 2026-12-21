# NetherSpirit — Telegram Bot

Standalone Next.js webhook service for the Netherworld Castle Telegram bot (@NetherSpirit_bot).

## Runtime

- Node.js 22+
- Next.js 16 / React 19
- Supabase JS for the private operations-event log
- Telegram Bot API

## Required environment

See `.env.example`. Set `TELEGRAM_TOKEN`, `TELEGRAM_WEBHOOK_SECRET`, `NEXT_PUBLIC_SUPABASE_URL`, and `SUPABASE_SECRET_KEY` (or `SUPABASE_SERVICE_ROLE_KEY`). Configure the owner and monitored chat IDs only when needed.

## Local checks

```bash
npm install
npm run typecheck
npm run build
```

## Webhook

Deploy this service to a dedicated HTTPS endpoint, then run `npm run webhook:set` with `TELEGRAM_TOKEN`, `TELEGRAM_WEBHOOK_SECRET`, and `NEXT_PUBLIC_SITE_URL` configured.

**Important:** a Telegram bot token has one active webhook URL. Do not set a webhook for this repository while the main Castle deployment is still using the same token. Move the webhook deliberately during cutover.

Telegram only sends messages from chats the bot is a member of and is permitted to receive. Group privacy settings and administrator status affect delivery.

## Scope

This repository contains Telegram webhook and event-processing code only. The castle website and 3D environment pipeline live in their own repositories.
