# NetherSpirit Bot — source backup

This repository is the independent source backup for the existing Telegram bot `@NetherSpirit_bot` used by Netherworld Castle.

The active production backend lives in `thenetherking09/NETHERWORLDDOMAINMAIN` and runs on the Castle's Vercel deployment. This repository preserves a copy of the bot's webhook, event processing, private audit migration, and webhook setup documentation.

## Important

- This is a backup source repository, not a second active bot deployment.
- Do not deploy this repository with the same Telegram bot token while the Castle webhook is active. Telegram permits one webhook per bot token; setting another webhook would replace the production endpoint.
- Do not commit Telegram bot tokens, webhook secrets, owner chat IDs, or Supabase credentials.
- Synchronize changes from the reviewed Castle source branch.
- Telegram only delivers updates the bot is entitled to receive. It cannot read personal conversations between other users or chats where it is not present.

See [Telegram operations](docs/telegram-operations.md).
