# Source-of-truth and backup policy

Source of truth: `thenetherking09/NETHERWORLDDOMAINMAIN`, branch `feat/telegram-signet-auth` until reviewed and merged. After merge, `main` becomes source of truth.

Backup: this repository stores a copy of the Telegram operations module and setup instructions. The production bot webhook is configured only in the Castle application. Keep source copies synchronized after changes and never register this backup as another webhook using the same bot token.
