export const questions = ['What kind of problems does Isabel work on?', 'Show me a project that involved research.', 'How does Isabel work with engineers?', 'What case study should I start with?']

const answers: Record<string, string> = {
  [questions[0]]:
    "Isabel works on products people turn to when they have a difficult decision to make. In WebMD Search, that meant finding an answer to a health question. In Homegenius, it meant explaining what they wanted before speaking with an agent. Her case studies follow the reasoning behind those experiences.",
  [questions[1]]:
    "Try WebMD Search. Isabel tested the experience with 15 participants on desktop and mobile. What she observed led her to reconsider how results were organized and how people could narrow a search. The case study connects those findings to the interface decisions.",
  [questions[2]]:
    "She brings engineers into the conversation while the design is still taking shape. That makes it easier to work through a constraint together instead of discovering it at handoff. She uses Claude and ChatGPT to prototype in the actual codebase, so the framework and existing components inform the design and engineers have a working starting point.",
  [questions[3]]:
    "Start with WebMD Search to see how research informed the design. SF Standard is a useful second stop if you’re interested in how she thinks about the experience around an article.",
}

const projectKnowledge = [
  {
    terms: ['sf standard', 'san francisco standard', 'news', 'reading experience'],
    answer:
      "For the SF Standard concept, Isabel followed the reader’s journey beyond opening an article. She explored what would help someone stay with a story and find something worth reading next. That question shaped the supporting interactions and the navigation.",
  },
  {
    terms: ['webmd search', 'health search', 'search results'],
    answer:
      "In WebMD Search, Isabel tested how 15 people used the experience on desktop and mobile. She looked closely at the moment someone decided which result to open, then used those observations to rethink how the results were presented.",
  },
  {
    terms: ['webmd classroom', 'classroom', 'health education'],
    answer:
      "WebMD Classroom helps people work through health education. Isabel focused on helping learners understand where they were in a lesson and what to do next, so navigating the product would take less attention away from learning.",
  },
  {
    terms: ['webmd pharmaceutical', 'pharmaceutical', 'pharma', 'drug database', 'medication'],
    answer:
      "WebMD’s drug database contains detailed information that can be hard to take in at once. Isabel used usability testing to understand how people looked for a particular answer. The design work gave them more useful ways into the content without removing the detail they might need.",
  },
  {
    terms: ['homegenius', 'home buyer', 'homebuyer', 'real estate agent'],
    answer:
      "Homegenius gathers a buyer’s preferences before connecting them with a local agent. Isabel designed the questions around what would make that next conversation useful, rather than treating the wizard as a form to complete.",
  },
  {
    terms: ['associa', 'hoa', 'community management'],
    answer:
      "Isabel turned The Associa Book into a digital resource people could use away from the office. She kept a connection to the printed book’s organization so existing readers could find their way without starting over.",
  },
  {
    terms: ['webmd care', 'healthcare provider', 'find a doctor', 'appointment booking'],
    answer:
      "WebMD Care brings finding a provider and booking an appointment into the same journey. Isabel worked through what a patient needed to know before choosing, then considered how the experience should carry that choice into scheduling.",
  },
  {
    terms: ['train my tongue', 'tmt', 'tongue thrust', 'speech therapy'],
    answer:
      "Train My Tongue supports speech therapy between appointments. Isabel designed the mobile experience around the exercises a provider assigns and the patient’s place in the program. Access remains connected to the provider through an enrollment code.",
  },
  {
    terms: ['digi', 'illustration plugin', 'figma plugin'],
    answer:
      'Digi is Isabel’s focused Figma plugin for browsing and using illustrations without leaving the design workflow. She intentionally kept the controls secondary so the assets stay easy to scan and the plugin gets out of the designer’s way.',
  },
  {
    terms: ['atomic', 'atomic design', 'design system'],
    answer:
      'Atomic is a flexible Figma design-system resource built from atoms through complete pages. Isabel designed it to create consistency and a shared language while still giving teams room to adapt patterns to different products.',
  },
  {
    terms: ['gin house', 'jazz club', 'brand identity', 'logo'],
    answer:
      'For Gin House Jazz Club, Isabel turned a historic Del Rio building and its connection to local culture into a refined visual identity. The hand-drawn architecture anchors the brand in a story no other venue can duplicate.',
  },
]

export function answerQuestion(question: string) {
  const q = question.toLowerCase().replace(/[^a-z0-9\s]/g, ' ')

  const project = projectKnowledge.find((entry) => entry.terms.some((term) => q.includes(term)))
  if (project) return project.answer

  if (q.includes('webmd')) {
    return "Isabel’s WebMD projects cover different moments in a person’s healthcare journey. Search starts with a question; Care follows the decision into finding a provider. The case studies show how she adjusted her approach to the task at hand."
  }
  if (q.includes('where') || q.includes('based') || q.includes('location') || q.includes('dallas')) {
    return 'Isabel is based in the Dallas–Fort Worth area in Texas.'
  }
  if (q.includes('education') || q.includes('degree') || q.includes('school')) {
    return 'Isabel has a BFA in Graphic Design and a master’s degree in UX Experience Design.'
  }
  if (q.includes('experience') || q.includes('background') || q.includes('career') || q.includes('about isabel')) {
    return "Isabel has more than 10 years of experience in product design. Her work spans healthcare, real estate, and automotive experiences. Those projects bring useful perspectives to intersecting domains such as finance and online retail. She uses research to understand that difficulty before choosing a design direction."
  }
  if (q.includes('skill') || q.includes('tool') || q.includes('figma') || q.includes('html') || q.includes('ai')) {
    return "Figma is central to Isabel’s design work. She also works with code and AI tools when a project calls for a working prototype or a closer look at implementation. Her Toolkit pages explain how those tools support particular design decisions."
  }
  if (q.includes('engineer') || q.includes('collaborat') || q.includes('team')) {
    return answers[questions[2]]
  }
  if (q.includes('research') || q.includes('testing') || q.includes('usability')) {
    return answers[questions[1]]
  }
  if (q.includes('start') || q.includes('recommend') || q.includes('which case')) {
    return answers[questions[3]]
  }
  if (q.includes('problem') || q.includes('industry') || q.includes('work on')) {
    return answers[questions[0]]
  }

  return "Ask me about a project you’re curious about, or tell me what kind of work you want to explore. I can point you to a relevant case study and explain why it might be a useful place to start."
}
