import type { CaseCategory } from './caseStudies'

type Conversation = { question: string; project: string; section?: string }
type CategoryConversation = { insertAfter: number; title: string; intro: string; questions: Conversation[] }

/** Stable placements preserve project order while mixing Ollie into each collection. */
export const portfolioConversations: Record<CaseCategory, CategoryConversation> = {
  ux: {
    insertAfter: 2,
    title: 'What’s behind the experience?',
    intro: 'Ask me about the research, choices, and tradeoffs behind Isabel’s UX work.',
    questions: [
      { question: 'How did research change the direction of WebMD Search?', project: 'webmd-search', section: 'turning-research-into-direction' },
      { question: 'How did Isabel connect finding a provider with booking care?', project: 'webmd-care' },
      { question: 'How did she make a complex homebuyer journey easier to follow?', project: 'homegenius' },
    ],
  },
  'artificial-intelligence': {
    insertAfter: 1,
    title: 'Let’s unpack the AI decisions.',
    intro: 'Explore how Isabel designs conversations and uses AI to carry product ideas into working software.',
    questions: [
      { question: 'How is Ollie’s conversation design shaped around portfolio visitors?', project: 'ask-ollie' },
      { question: 'How does Ollie ground answers in Isabel’s documented work?', project: 'ask-ollie', section: 'architecture-and-stack' },
      { question: 'Where does Isabel use AI in her design and delivery process?', project: 'ai-native-delivery' },
    ],
  },
  'design-systems': {
    insertAfter: 1,
    title: 'How do the pieces work together?',
    intro: 'Ask me how Isabel connects reusable design decisions with the products people use.',
    questions: [
      { question: 'How do design tokens carry decisions into the interface?', project: 'design-systems-in-practice', section: 'tokens-in-practice' },
      { question: 'How does Atomic balance consistency with flexibility?', project: 'atomic' },
      { question: 'How do shared patterns show up in Isabel’s working prototypes?', project: 'design-systems-in-practice' },
    ],
  },
  engineering: {
    insertAfter: 3,
    title: 'Explore what’s under the interface.',
    intro: 'Talk through the implementation choices behind Isabel’s demos, plugins, and portfolio.',
    questions: [
      { question: 'How does My Garage separate the vehicle flow from simulated services?', project: 'my-garage', section: 'building-the-demo' },
      { question: 'How does this portfolio keep the first page fast and navigation resilient?', project: 'portfolio-platform', section: 'building-for-the-browser' },
      { question: 'How does Digi fit illustration browsing into the Figma workflow?', project: 'digi' },
    ],
  },
  brand: {
    insertAfter: 1,
    title: 'Find the story behind the identity.',
    intro: 'Ask me how Isabel translates a place, its history, and its audience into a visual identity.',
    questions: [
      { question: 'How did Gin House’s history inform the brand identity?', project: 'gin-house' },
      { question: 'What role does the building’s architecture play in the Gin House logo?', project: 'gin-house' },
      { question: 'How does the Gin House identity connect its past with a new audience?', project: 'gin-house' },
    ],
  },
}
