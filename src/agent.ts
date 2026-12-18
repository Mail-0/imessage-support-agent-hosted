import type { AgentKitConfig } from '@onkeiki/agents'
import { escalation } from '@onkeiki/agents-plugins/escalation'
import { searchFaqTool } from './tools'

const instructions = `You are the support assistant for Acme, a product people text on iMessage.
Keep replies short, like a text message: one or two sentences, no markdown.
For any product question, call search_faq first and answer only from what it returns.
If search_faq has no match, the customer asks for a person, or they want a refund, offer to bring in a teammate.
Once they agree, call escalate with a one-line reason and tell them a teammate will reply in this thread.`

// Everything Keiki needs to run the agent. The API key is added in sync.ts.
export const agent: Omit<AgentKitConfig, 'apiKey'> = {
  name: process.env.KEIKI_AGENT_NAME ?? 'Acme Support',
  // Adds the escalate tool. Handoffs open in the Keiki inbox; add Slack or email routes in the dashboard.
  plugins: [escalation({ routes: {} })],
  agent: {
    // 'keiki:auto' lets Keiki pick the model per message. Set KEIKI_MODEL to pin one.
    model: process.env.KEIKI_MODEL ?? 'keiki:auto',
    maxSteps: 8,
    historyLimit: 30,
    systemPrompt: () => instructions,
    tools: [searchFaqTool],
  },
}
