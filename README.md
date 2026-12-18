# iMessage AI agent without running servers

Put your product in iMessage with Keiki: a support agent that answers from your FAQ and hands the conversation to your team, and Keiki runs it, so there is no server to deploy.

**Text it now:** text `K-XXXX` to the Keiki test line: [sms:+1XXXXXXXXXX?&body=K-XXXX](sms:+1XXXXXXXXXX?&body=K-XXXX)

<!-- YouTube demo: replace VIDEO_ID once the clip is uploaded -->
[![Demo: texting the support agent on iMessage](https://img.youtube.com/vi/VIDEO_ID/maxresdefault.jpg)](https://www.youtube.com/watch?v=VIDEO_ID)

Template page: [onkeiki.com/templates/imessage-support-agent-hosted](https://onkeiki.com/templates/imessage-support-agent-hosted?ref=gh-imessage-support-agent-hosted) · Guide: [How do I launch an iMessage agent without running servers?](https://onkeiki.com/content/how-do-i-launch-an-imessage-agent-without-running-servers?ref=gh-imessage-support-agent-hosted) · Docs: [Cloud-served agents](https://onkeiki.com/docs/cloud-agents)

Want the model loop on your own servers instead? Use the self-hosted version, [Mail-0/imessage-support-agent](https://github.com/Mail-0/imessage-support-agent).

## Deploy

There is nothing to host. Deploying means syncing the agent's config to Keiki.

[![Fork on GitHub](https://img.shields.io/badge/Fork-this%20repo-181717?logo=github)](https://github.com/Mail-0/imessage-support-agent-hosted/fork)

Fork the repo and add a `KEIKI_API_KEY` repository secret (Keiki dashboard → Settings → API keys). [`.github/workflows/sync.yml`](.github/workflows/sync.yml) then syncs the agent on every push to `main`.

Or sync from your machine. `kit.sync()` bundles your tools with Bun, so install [Bun](https://bun.sh) first:

```sh
git clone https://github.com/Mail-0/imessage-support-agent-hosted && cd imessage-support-agent-hosted
npm install
cp .env.example .env   # add KEIKI_API_KEY
npm run sync
```

The sync prints the agent's id. [Attach an iMessage line](https://onkeiki.com/docs/channels#imessage-lines) to the agent in the dashboard, or use the test line above, and text it.

## The code

The whole deploy is [`src/sync.ts`](src/sync.ts):

```ts
import { create } from '@onkeiki/agents'
import { agent } from './agent'

const kit = create({ ...agent, apiKey: process.env.KEIKI_API_KEY! })
await kit.sync()
```

`agent` in [`src/agent.ts`](src/agent.ts) is plain config: instructions, `model: 'keiki:auto'`, the `search_faq` tool and the `escalation({ routes: {} })` plugin from `@onkeiki/agents-plugins/escalation`.

| File | What it does |
|---|---|
| [`src/sync.ts`](src/sync.ts) | Creates the kit and pushes it to Keiki with `kit.sync()` |
| [`src/agent.ts`](src/agent.ts) | Instructions, model, tools and the handoff setting |
| [`src/tools.ts`](src/tools.ts) | `search_faq`, defined with `defineTool` and run by Keiki |
| [`src/faq.ts`](src/faq.ts) | Your product's questions and answers. Edit these first |

## How it works

1. `npm run sync` renders the instructions, bundles `search_faq` into a standalone artifact and sends both to Keiki in one request.
2. A customer texts your agent's iMessage line.
3. Keiki runs the turn: it picks a model, calls `search_faq` when the question is about your product and replies in the thread.
4. When there is no answer, or the customer asks for a person, the agent offers a teammate and calls the built-in `escalate` tool once they agree.
5. The conversation opens in the Keiki Handoffs queue. A teammate claims it and replies in the same thread, and the agent stays quiet until they hand it back.

## FAQ

### How do I launch an iMessage agent without running servers?

Describe the agent with `create()` from `@onkeiki/agents` and call `kit.sync()`. Keiki stores the config, runs every turn and delivers the replies, so the only thing you run is the sync command, from your laptop or a GitHub Action.

### Which model answers, and can I choose it?

By default the agent uses `keiki:auto`, which lets Keiki choose how to handle each message. Set `KEIKI_MODEL` to a model id to pin one, then sync again.

### Where do handoffs go?

`escalation({ routes: {} })` gives the agent the `escalate` tool, and every escalation lands in the dashboard Handoffs queue. To also get a Slack or email notification, add a route on the agent in the dashboard.

### How do I answer from my real help center instead of a list?

Replace `searchFaq` in `src/faq.ts` with a request to your help center's search API. Store its key as a Keiki secret and read it in the tool with `ctx.secrets.get(...)`, never in the code.

### Why does `npm run sync` need Bun?

`kit.sync()` uses `Bun.build` to bundle each tool into the artifact Keiki runs, so the sync step runs under Bun. Install and type checks work with npm and Node.

### What changes if I add WhatsApp or Slack later?

Nothing in this repo. Channels are attached to the agent on Keiki, and `search_faq` and `escalate` are named for what they do, so the same agent answers on every channel.

## Links

- [Template page](https://onkeiki.com/templates/imessage-support-agent-hosted?ref=gh-imessage-support-agent-hosted)
- [Guide: How do I launch an iMessage agent without running servers?](https://onkeiki.com/content/how-do-i-launch-an-imessage-agent-without-running-servers?ref=gh-imessage-support-agent-hosted)
- [Docs: Cloud-served agents](https://onkeiki.com/docs/cloud-agents) and [SDK reference](https://onkeiki.com/docs/sdk)
- [Self-hosted version: imessage-support-agent](https://github.com/Mail-0/imessage-support-agent)
- [iMessage AI agent with Next.js and the Vercel AI SDK](https://github.com/Mail-0/imessage-ai-sdk-starter)

## License

MIT
