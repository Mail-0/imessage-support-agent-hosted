// Your product's answers. Edit these, or swap searchFaq for a call to your help center.
export type FaqEntry = { question: string; answer: string; keywords: string[] }

export const faq: FaqEntry[] = [
  {
    question: 'How do I reset my password?',
    answer: 'Tap "Forgot password" on the sign-in screen. The reset link arrives by email and works for 30 minutes.',
    keywords: ['password', 'reset', 'login', 'sign in', 'locked'],
  },
  {
    question: 'How do I cancel my plan?',
    answer: 'Go to Settings, then Billing, then Cancel plan. You keep access until the end of the billing period.',
    keywords: ['cancel', 'plan', 'subscription', 'billing', 'downgrade'],
  },
  {
    question: 'Can I get a refund?',
    answer: 'Refunds are available within 14 days of a charge. A teammate reviews each request.',
    keywords: ['refund', 'charge', 'money back', 'charged'],
  },
  {
    question: 'How long does shipping take?',
    answer: 'Orders ship in 1 to 2 business days and arrive 3 to 5 business days after that.',
    keywords: ['shipping', 'delivery', 'ship', 'arrive', 'order'],
  },
]

// Ranks entries by how many of their keywords appear in the query.
export function searchFaq(query: string, limit = 2): Array<Omit<FaqEntry, 'keywords'>> {
  const text = query.toLowerCase()
  return faq
    .map((entry) => ({ entry, score: entry.keywords.filter((k) => text.includes(k)).length }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ entry: { question, answer } }) => ({ question, answer }))
}
