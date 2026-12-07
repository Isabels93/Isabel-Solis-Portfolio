import { useEffect, useRef, useState } from 'react'
import SiteNav from '../components/SiteNav'
import SiteFooter from '../components/SiteFooter'
import Reveal from '../components/Reveal'
import { DotBackground, PageTag } from '../components/ui'

const questions = ['What kind of problems does Isabel work on?', 'Show me a project that involved research.', 'How does Isabel work with engineers?', 'What case study should I start with?']

const answers: Record<string, string> = {
  [questions[0]]:
    "Isabel works on products people turn to when they have a difficult decision to make. In WebMD Search, that meant finding an answer to a health question. In Homegenius, it meant explaining what they wanted before speaking with an agent. Her case studies follow the reasoning behind those experiences.",
  [questions[1]]:
    "Try WebMD Search. Isabel tested the experience with 15 participants on desktop and mobile. What she observed led her to reconsider how results were organized and how people could narrow a search. The case study connects those findings to the interface decisions.",
  [questions[2]]:
    "She brings engineers into the conversation while the design is still taking shape. That makes it easier to work through a constraint together instead of discovering it at handoff. Her experience with HTML and CSS helps make those discussions specific.",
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

function answerQuestion(question: string) {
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
    return "Isabel has more than 10 years of experience in product design. Much of her work has been in healthcare and real estate, where a confusing interface can get in the way of an important decision. She uses research to understand that difficulty before choosing a design direction."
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

type Msg = { from: 'user' | 'ai'; text: string }

export default function AskAi() {
  const [msgs, setMsgs] = useState<Msg[]>([{ from: 'ai', text: "Hi, I'm Ollie. Tell me what you’d like to know about Isabel’s work, and I’ll help you find a place to start." }])
  const [draft, setDraft] = useState('')
  const [typing, setTyping] = useState(false)
  const logRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: 'smooth' })
  }, [msgs, typing])

  const ask = (q: string) => {
    const text = q.trim()
    if (!text) return
    setMsgs((m) => [...m, { from: 'user', text }])
    setDraft('')
    setTyping(true)
    window.setTimeout(() => {
      setMsgs((m) => [
        ...m,
        {
          from: 'ai',
          text: answers[text] ?? answerQuestion(text),
        },
      ])
      setTyping(false)
    }, 900)
  }

  return (
    <div className="flex w-full flex-col items-center justify-center">
      <DotBackground className="flex w-full flex-col items-center justify-center section-shell">
        <div className="relative flex w-full flex-col items-center justify-center section-gap">
          <SiteNav ollieMode="ask" />
          <div className="hero-frame flex w-full flex-col items-start gap-[0.875rem]">
            <PageTag>Ask Ollie</PageTag>
            <div className="hero-card hero-card--padded flex w-full items-start gap-6 rounded-panel border border-solid border-[#e5e5e5] bg-white shadow-[0_0.0625rem_0.1875rem_0_rgba(0,0,0,0.1),0_0.0625rem_0.125rem_-0.0625rem_rgba(0,0,0,0.1)] max-md:flex-col md:gap-10">
              <div className="relative size-[5.625rem] shrink-0 overflow-hidden rounded-full bg-black md:size-[6.0625rem]">
                <img src="./assets/ollie-ai-avatar.gif" alt="Ollie" className="absolute top-[12.95%] left-[13.31%] size-[74.7%] max-w-none" />
              </div>
              <div className="flex min-w-px flex-1 flex-col items-start gap-4 text-[#2a2a28] [word-break:break-word]">
                <h1 className="w-full font-['Hanken_Grotesk:Medium'] text-[2.125rem] leading-[1.15] font-medium md:text-[2.75rem] lg:text-[3.4375rem]">Ask Ollie</h1>
                <p className="w-full font-['Hanken_Grotesk:Regular'] text-[1.125rem] leading-[1.625rem] font-normal">
                  Not sure where to start? Tell Ollie what interests you. He can point you toward a project and give you a little context before you read the case study.
                </p>
              </div>
            </div>
          </div>
        </div>
      </DotBackground>

      <section className="flex w-full flex-col items-start bg-white section-shell">
        <div className="flex w-full items-start section-gap max-md:flex-col max-md:items-stretch">
          <Reveal className="flex min-w-px flex-1 flex-col items-start self-stretch rounded-detail bg-white drop-shadow-[0_0.25rem_0.3125rem_rgba(0,0,0,0.1)]">
            <div className="flex w-full items-center gap-3 rounded-t-[0.75rem] bg-[#16150f] px-6 py-[1.125rem]">
              <div className="relative size-[3.75rem] shrink-0 overflow-hidden rounded-full bg-black">
                <img src="./assets/optimized/about-ollie-avatar.webp" alt="Ollie" className="absolute top-[-23.49%] left-[4.88%] h-[119.57%] w-[89.82%] max-w-none" />
              </div>
              <div className="flex min-w-px flex-1 flex-col items-start gap-[0.375rem]">
                <p className="w-full font-['Hanken_Grotesk:Regular'] text-[1rem] leading-[normal] text-white">Ollie</p>
                <div className="flex w-full items-center gap-2">
                  <span className="relative size-[0.375rem] shrink-0 rounded-detail bg-[#4ade80]">
                    <span className="absolute inset-0 rounded-full bg-[#4ade80]" style={{ animation: 'ping-ring 1.8s ease-out infinite' }} />
                  </span>
                  <p className="min-w-px flex-1 font-['Hanken_Grotesk:Regular'] text-[0.875rem] leading-[normal] text-white">Available 24/7</p>
                </div>
              </div>
            </div>

            <div className="flex min-h-[20rem] w-full flex-1 flex-col rounded-b-[0.75rem] border-x border-b border-solid border-[#e6e6e6] bg-white">
              <div ref={logRef} className="flex max-h-[21.25rem] flex-1 flex-col gap-3 overflow-y-auto p-5">
                {msgs.map((m, i) => (
                  <div
                    key={i}
                    className={`max-w-[85%] rounded-detail px-4 py-3 font-['Hanken_Grotesk:Regular'] text-[0.9375rem] leading-[1.45] ${m.from === 'user' ? 'self-end bg-[#4a3aff] text-white' : 'self-start bg-[#f3f5fd] text-[#16150f]'}`}
                    style={{ animation: 'fade-up 0.4s cubic-bezier(0.22,1,0.36,1) both' }}
                  >
                    {m.text}
                  </div>
                ))}
                {typing && (
                  <div className="flex w-fit gap-1 rounded-detail bg-[#f3f5fd] px-4 py-3">
                    {[0, 1, 2].map((d) => (
                      <span key={d} className="size-[0.375rem] rounded-full bg-[#4a3aff]" style={{ animation: `float-bob 0.9s ease-in-out ${d * 0.15}s infinite` }} />
                    ))}
                  </div>
                )}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  ask(draft)
                }}
                className="flex gap-2 border-t border-solid border-[#e6e6e6] p-3"
              >
                <input
                  aria-label="Ask about a project"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Ask about a project…"
                  className="site-field min-w-0 flex-1 px-[0.875rem] py-[0.625rem] text-[1rem]"
                />
                <button type="submit" className="site-button">
                  Send
                </button>
              </form>
            </div>

          </Reveal>

          <Reveal delay={120} className="flex min-w-px flex-1 flex-col items-start gap-6">
            <p className="w-full font-['Hanken_Grotesk:Medium'] text-[1.5rem] leading-[2rem] font-medium text-[#16150f]">Things you can ask</p>
            <div className="flex w-full flex-col items-start gap-4">
              {questions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => ask(q)}
                  className="site-button site-button--start w-full"
                >
                  {q}
                </button>
              ))}
            </div>
            <div className="flex w-full flex-col items-start gap-4 rounded-panel bg-[#16150f] p-6 text-white [word-break:break-word]">
              <p className="font-['Hanken_Grotesk:Bold'] text-[1.125rem] leading-[1.625rem] font-bold text-white">About Ollie</p>
              <p className="w-full font-['Hanken_Grotesk:Regular'] text-[1rem] leading-[normal] font-normal">Ollie answers from my portfolio content. He can summarize my work, but the case studies are the source of truth.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
