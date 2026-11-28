# Working on this repo

This is a public starter: an iMessage support agent defined with `@onkeiki/agents` and hosted on Keiki. `npm run sync` pushes it; Keiki runs every turn.

- Use only real `@onkeiki/*` exports. Check the package's types in `node_modules/@onkeiki/*` before using an API.
- Agent tools are channel-neutral (`search_faq`, `lookup_order`, `check_availability`), never named after a channel (`imessage_*`).
- Tools run on Keiki, not here. Keep them self-contained and read keys with `ctx.secrets`, never from code.
- Secrets live only in environment variables. `.env` and `.env*.local` stay gitignored; `.env.example` lists every variable with no values.
- Keep the app small and readable: one file per concern, no frameworks beyond `@onkeiki/agents` and Effect.
- README claims must match the code. Update the README in the same commit as the code it describes.
- Copy follows Keiki positioning: "Put your product in iMessage". Say "your product", not "your company" or "business". Don't name competitors, write comparison copy, or make unconfirmed claims.
- Before pushing, run `npm run typecheck` and `npm run build`. `npm run sync` needs Bun.
