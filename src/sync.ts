import { create } from '@onkeiki/agents'
import { agent } from './agent'

const apiKey = process.env.KEIKI_API_KEY
if (!apiKey) {
  console.error('Set KEIKI_API_KEY (Keiki dashboard -> Settings -> API keys) in .env, then run npm run sync.')
  process.exit(1)
}

// Pushes the prompt, model, tools and handoff setting to Keiki. Keiki runs the agent from here.
const kit = create({ ...agent, apiKey })
await kit.sync()
