import { useEffect, useRef, useState, type FormEvent } from 'react'
import SiteNav from '../components/SiteNav'
import SiteFooter from '../components/SiteFooter'
import Reveal from '../components/Reveal'
import { DotBackground, PageTag } from '../components/ui'
import { lock, tryUnlock, useUnlocked } from '../lib/access'

const questions = ['What kind of problems does Isabel work on?', 'Show me a project that involved research.', 'How does Isabel work with engineers?', 'What case study should I start with?']

const answers: Record<string, string> = {
  [questions[0]]:
    'Isabel designs complex digital products where people have to make high-stakes decisions: finding trustworthy health information, choosing a real estate agent, or understanding how a community association works. Her work blends research, systems thinking and UI design.',
  [questions[1]]:
    'WebMD Search is a good one. Isabel ran unmoderated usability tests with 15 participants on desktop and mobile, mapped the journey, and turned what she heard into content-type filters, a WebMD Spotlight module and a clearer hierarchy. It lives under Portfolio → User Experience.',
  [questions[2]]:
    'Closely and early. She brings engineers into discovery, shares context before handing off designs, and builds design-system patterns that are easy to implement. She also writes HTML/CSS and custom Figma plugins, which keeps conversations concrete.',
  [questions[3]]:
    'Start with SF Standard if you like reading-experience design, or WebMD Search if you want to see research turning into product decisions. Both walk through the problem, research, opportunities and key decisions.',
}

const projectKnowledge = [
  {
    terms: ['sf standard', 'san francisco standard', 'news', 'reading experience'],
    answer:
      'In the SF Standard case study, Isabel focused on helping readers navigate local reporting, read comfortably and find a reason to keep exploring. Research moved the work beyond a visual refresh toward navigation, readability, personalization and a small supporting design system.',
  },
  {
    terms: ['webmd search', 'health search', 'search results'],
    answer:
      'WebMD Search shows Isabel turning research into product direction. She tested with 15 participants across desktop and mobile, then improved scanability, content-type clarity, relevance and the path from a health question to a trustworthy answer.',
  },
  {
    terms: ['webmd classroom', 'classroom', 'health education'],
    answer:
      'WebMD Classroom is a structured health-learning experience. Isabel clarified progress, lesson navigation and the next action so people could move through videos and supporting material without losing context.',
  },
  {
    terms: ['webmd pharmaceutical', 'pharmaceutical', 'pharma', 'drug database', 'medication'],
    answer:
      'The WebMD Pharmaceutical work made dense medication information easier to find and understand. Isabel used usability testing on desktop and mobile to clarify search, hierarchy, side effects, precautions, interactions, images and reviews.',
  },
  {
    terms: ['homegenius', 'home buyer', 'homebuyer', 'real estate agent'],
    answer:
      'Homegenius Wizard guides homebuyers through location, price and property preferences before matching them with a local agent. Isabel designed it to add useful context and make the transition from online research to human help more meaningful.',
  },
  {
    terms: ['associa', 'hoa', 'community management'],
    answer:
      'The Associa Book project transformed a familiar printed guide into a portable, searchable digital resource. Isabel preserved the structure people already knew while improving access, sharing and use in real working environments.',
  },
  {
    terms: ['webmd care', 'healthcare provider', 'find a doctor', 'appointment booking'],
    answer:
      'WebMD Care helps people compare healthcare providers and move from discovery to scheduling. Isabel brought filters, profiles, reviews, insurance context, availability and booking into a clearer decision-making journey.',
  },
  {
    terms: ['train my tongue', 'tmt', 'tongue thrust', 'speech therapy'],
    answer:
      'Train My Tongue is a digital therapy platform for structured speech exercises between appointments. Isabel focused on making assigned practice, program position and progress clear for patients while supporting the provider-led access model.',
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
    return 'Isabel’s WebMD work spans Search, Classroom, Pharmaceutical information and WebMD Care. Across those projects she used research and systems thinking to make health information, learning, provider selection and appointment booking easier to understand.'
  }
  if (q.includes('where') || q.includes('based') || q.includes('location') || q.includes('dallas')) {
    return 'Isabel is based in the Dallas–Fort Worth area in Texas.'
  }
  if (q.includes('education') || q.includes('degree') || q.includes('school')) {
    return 'Isabel has a BFA in Graphic Design and a master’s degree in UX Experience Design.'
  }
  if (q.includes('experience') || q.includes('background') || q.includes('career') || q.includes('about isabel')) {
    return 'Isabel is a Senior Product Designer with more than 10 years of experience across health, real estate, membership, financial services and other complex digital products. She works where user needs, business goals and technical constraints meet.'
  }
  if (q.includes('skill') || q.includes('tool') || q.includes('figma') || q.includes('html') || q.includes('ai')) {
    return 'Her toolkit includes product strategy, UX research, interaction and UI design, systems thinking, service design, prototyping, design systems, AI, Figma, HTML/CSS and custom Figma plugins.'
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

  return 'I can answer questions about Isabel’s background, skills, design approach, or a specific case study such as SF Standard, WebMD Search, Homegenius, Associa, Digi or Atomic. Ask me about the project or topic you’re interested in.'
}

type Msg = { from: 'user' | 'ai'; text: string }

export default function AskAi() {
  const unlocked = useUnlocked()
  const [pw, setPw] = useState('')
  const [error, setError] = useState(false)
  const [msgs, setMsgs] = useState<Msg[]>([{ from: 'ai', text: "Hi, I'm Ollie. Ask me about Isabel's projects, research, or how she works with product and engineering." }])
  const [draft, setDraft] = useState('')
  const [typing, setTyping] = useState(false)
  const logRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: 'smooth' })
  }, [msgs, typing])

  const unlock = (e: FormEvent) => {
    e.preventDefault()
    if (tryUnlock(pw)) {
      setError(false)
      setPw('')
    } else {
      setError(true)
    }
  }

  const ask = (q: string) => {
    if (!unlocked) {
      setError(true)
      document.getElementById('ai-password')?.focus()
      return
    }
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
      <DotBackground className="flex w-full flex-col items-center justify-center p-5 md:p-10 lg:p-[80px]">
        <div className="relative flex w-full flex-col items-center justify-center gap-[60px]">
          <SiteNav />
          <div className="flex w-full max-w-[1000px] flex-col items-start gap-[14px]">
            <PageTag>🐾 Ollie</PageTag>
            <div className="flex w-full items-start justify-center gap-10 overflow-clip rounded-[18px] border border-solid border-[#e5e5e5] bg-white p-6 shadow-[0_1px_3px_0_rgba(0,0,0,0.1),0_1px_2px_-1px_rgba(0,0,0,0.1)] md:p-10 lg:p-[60px] max-md:flex-col">
              <div className="flex size-[90px] shrink-0 items-center justify-center overflow-hidden rounded-[16777200px] bg-[#4a3aff]">
                <img src="/assets/65ea2.png" alt="Ollie" className="size-full object-cover object-[center_28%]" />
              </div>
              <div className="flex min-w-px flex-1 flex-col items-start gap-4 text-[#2a2a28] [word-break:break-word]">
                <h1 className="w-full font-['Hanken_Grotesk:Medium'] text-[34px] leading-[normal] font-medium md:text-[44px] lg:text-[55px]">Ollie</h1>
                <p className="w-full font-['Hanken_Grotesk:Regular'] text-[18px] leading-[28px] font-normal md:text-[24px] md:leading-[32px]">
                  Ask Ollie about my projects, research, or the way I work with product and engineering for a quick overview of my experience and case studies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </DotBackground>

      <section className="flex w-full flex-col items-start bg-white p-5 md:p-10 lg:p-[80px]">
        <div className="flex w-full items-start gap-10 md:gap-[60px] max-md:flex-col max-md:items-stretch">
          <Reveal className="flex min-w-px flex-1 flex-col items-start self-stretch rounded-[12px] bg-white drop-shadow-[0_4px_5px_rgba(0,0,0,0.1)]">
            <div className="flex w-full items-center gap-3 rounded-t-[12px] bg-[#16150f] px-6 py-[18px]">
              <div className="flex size-[36px] shrink-0 items-center justify-center overflow-hidden rounded-[16777200px] bg-[#4a3aff]">
                <img src="/assets/65ea2.png" alt="Ollie" className="size-full object-cover object-[center_28%]" />
              </div>
              <div className="flex min-w-px flex-1 flex-col items-start gap-[6px]">
                <p className="w-full font-['Hanken_Grotesk:Regular'] text-[16px] leading-[normal] text-white">Ollie</p>
                <div className="flex w-full items-center gap-2">
                  <span className="relative size-[6px] shrink-0 rounded-[16777200px] bg-[#4ade80]">
                    <span className="absolute inset-0 rounded-full bg-[#4ade80]" style={{ animation: 'ping-ring 1.8s ease-out infinite' }} />
                  </span>
                  <p className="min-w-px flex-1 font-['Hanken_Grotesk:Regular'] text-[14px] leading-[normal] text-white">{unlocked ? 'Unlocked · Available 24/7' : 'Password protected · Available 24/7'}</p>
                  {unlocked && (
                    <button type="button" onClick={lock} className="text-[12px] text-white/70 underline hover:text-white">
                      Lock
                    </button>
                  )}
                </div>
              </div>
            </div>

            {unlocked ? (
              <div className="flex min-h-[320px] w-full flex-1 flex-col rounded-b-[12px] border-x border-b border-solid border-[#e6e6e6] bg-white">
                <div ref={logRef} className="flex max-h-[340px] flex-1 flex-col gap-3 overflow-y-auto p-5">
                  {msgs.map((m, i) => (
                    <div
                      key={i}
                      className={`max-w-[85%] rounded-[14px] px-4 py-3 font-['Hanken_Grotesk:Regular'] text-[15px] leading-[1.45] ${m.from === 'user' ? 'self-end bg-[#4a3aff] text-white' : 'self-start bg-[#f3f5fd] text-[#16150f]'}`}
                      style={{ animation: 'fade-up 0.4s cubic-bezier(0.22,1,0.36,1) both' }}
                    >
                      {m.text}
                    </div>
                  ))}
                  {typing && (
                    <div className="flex w-fit gap-1 rounded-[14px] bg-[#f3f5fd] px-4 py-3">
                      {[0, 1, 2].map((d) => (
                        <span key={d} className="size-[6px] rounded-full bg-[#4a3aff]" style={{ animation: `float-bob 0.9s ease-in-out ${d * 0.15}s infinite` }} />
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
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Ask about a project…"
                    className="min-w-px flex-1 rounded-[12px] border border-solid border-[#e6e6e6] px-[14px] py-[10px] font-['Hanken_Grotesk:Regular'] text-[16px] outline-none focus:border-[#4a3aff]"
                  />
                  <button type="submit" className="rounded-[100px] bg-[#4a3aff] px-5 font-['Hanken_Grotesk:SemiBold'] text-[16px] font-semibold text-white transition-transform active:scale-95">
                    Send
                  </button>
                </form>
              </div>
            ) : (
              <form onSubmit={unlock} className="flex w-full flex-1 flex-col items-center justify-center gap-5 rounded-b-[12px] border-x border-b border-solid border-[#e6e6e6] px-6 py-10">
                <div className="flex w-full flex-col items-center justify-center gap-[14px] text-center [word-break:break-word]">
                  <p className="font-['Hanken_Grotesk:Bold'] text-[18px] leading-[26px] font-bold text-[#16150f]">Ollie</p>
                  <p className="font-['Hanken_Grotesk:Regular'] text-[14px] leading-[normal] whitespace-nowrap text-[#888]">Enter the password to continue</p>
                </div>
                <input
                  id="ai-password"
                  type="password"
                  value={pw}
                  onChange={(e) => {
                    setPw(e.target.value)
                    setError(false)
                  }}
                  placeholder="Password"
                  aria-invalid={error}
                  className={`h-[43px] w-full max-w-[375px] rounded-[12px] border border-solid px-[14px] py-[10px] font-['Hanken_Grotesk:Regular'] text-[16px] outline-none placeholder:text-[#757575] focus:border-[#4a3aff] ${error ? 'border-red-400' : 'border-[#e6e6e6]'}`}
                  style={error ? { animation: 'shake 0.4s' } : undefined}
                />
                {error && <p className="-mt-2 font-['Hanken_Grotesk:Regular'] text-[13px] text-red-500">That password isn't right. Try again, or request access from the contact page.</p>}
                <button type="submit" className="flex w-full max-w-[250px] items-center justify-center rounded-[100px] bg-[#4a3aff] p-[14px] font-['Hanken_Grotesk:SemiBold'] text-[16px] leading-[normal] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(74,58,255,0.35)] active:scale-95">
                  Unlock
                </button>
              </form>
            )}
          </Reveal>

          <Reveal delay={120} className="flex min-w-px flex-1 flex-col items-start gap-6">
            <p className="w-full font-['Hanken_Grotesk:Medium'] text-[24px] leading-[32px] font-medium text-[#16150f]">Things you can ask</p>
            <div className="flex w-full flex-col items-start gap-4">
              {questions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => ask(q)}
                  className="flex w-full flex-col items-start rounded-[12px] border border-solid border-[#e5e5e5] bg-[#f3f5fd] px-4 py-3 text-left font-['Hanken_Grotesk:Regular'] text-[16px] leading-[normal] text-[#444] transition-all duration-300 hover:translate-x-1 hover:border-[#4a3aff]/40 hover:bg-[#ebeefc]"
                >
                  {q}
                </button>
              ))}
            </div>
            <div className="flex w-full flex-col items-start gap-4 rounded-[16px] bg-[#16150f] p-6 text-white [word-break:break-word]">
              <p className="font-['Hanken_Grotesk:Bold'] text-[18px] leading-[26px] font-bold whitespace-nowrap">About Ollie</p>
              <p className="w-full font-['Hanken_Grotesk:Regular'] text-[16px] leading-[normal] font-normal">Ollie answers from my portfolio content. He can summarize my work, but the case studies are the source of truth.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
