import { defineTool } from '@onkeiki/agents'
import { Effect, Schema } from 'effect'
import { searchFaq } from './faq'

// kit.sync() bundles each tool and Keiki runs it. Name tools for what they do, never the channel.
export const searchFaqTool = defineTool({
  name: 'search_faq',
  description: 'Search the product FAQ for answers to a customer question. Returns the closest matches.',
  input: Schema.Struct({
    query: Schema.String.annotations({ description: 'The customer question, in their words' }),
  }),
  execute: ({ query }) => Effect.succeed({ matches: searchFaq(query) }),
})
