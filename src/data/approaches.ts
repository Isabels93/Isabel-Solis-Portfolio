import approachIndex from './approach-index.json'

type ApproachDetails = {
  slug: string
  intro: string
  steps: { title: string; text: string; example: { slug: string; text: string } }[]
  outcomes: string[]
  related: string[]
  skills: string[]
  reading?: { title: string; href: string }
}

/** Process guidance paired with evidence from the full case narratives. */
const details: ApproachDetails[] = [
  {
    slug: 'product-strategy',
    intro: "There are usually more things a team could build than it has time to build well. I use product strategy to decide which problem deserves our attention. That decision needs a reason the team can return to when another promising idea comes along.",
    steps: [
      {
        title: 'Frame the decision before proposing features',
        text: "I ask what someone is trying to accomplish and where the current product gets in the way. Then I work with the team to write down the problem we think is worth solving. If the statement already names a feature, I question whether we have decided on the answer too soon.",
        example: { slug: 'homegenius', text: 'Homegenius needed to gather useful buyer preferences without making the start of a home search feel like a long form. Connecting those preferences to a local agent gave the wizard a purpose beyond collecting answers.' },
      },
      {
        title: 'Find the opportunity in the existing journey',
        text: "Before proposing a new feature, I follow the task through the existing product. Sometimes the capability is already there and people simply cannot find it. Seeing that distinction helps me put the team’s effort where it is more likely to make a difference.",
        example: { slug: 'webmd-search', text: "WebMD already had useful health content. The research showed that people struggled to recognize which result would help, so I focused on how the existing content was presented." },
      },
      {
        title: 'Make priorities and tradeoffs explicit',
        text: "I ask what we would have to give up to pursue a direction. A feature may solve one problem while creating extra work somewhere else. I work through that tradeoff with the team and record why we chose one direction, so the reasoning is still available when priorities change.",
        example: { slug: 'sf-standard', text: "For the SF Standard concept, I narrowed the exploration around what would help a reader stay with a story. That gave me a reason to question whether each proposed feature earned its place." },
      },
      {
        title: 'Turn the direction into something we can evaluate',
        text: "I build enough of the direction to test the decision behind it. In a guided flow, for example, the important question might be whether someone understands why we are asking for a piece of information at that moment. The team should agree on what evidence would justify moving forward.",
        example: { slug: 'homegenius', text: "Homegenius gives a team something specific to evaluate: does asking one question at a time help a buyer explain what they want before meeting an agent?" },
      },
    ],
    outcomes: ['A shared problem statement and a focused set of opportunities.', "The reasoning behind the chosen direction, including what still needs to be learned.", 'A flow or prototype with clear questions for the next evaluation.'],
    related: ['ux-research', 'systems-thinking'], skills: ['product-design', 'service-design'],
  },
  {
    slug: 'ux-research',
    intro: "I begin research with a decision I cannot make confidently yet. The method follows from that uncertainty. Watching someone attempt a task can tell me something an opinion about a finished screen cannot.",
    steps: [
      {
        title: 'Choose the uncertainty and the right method',
        text: "I write down what the team needs to decide before planning a study. Learning how an unfamiliar workflow operates calls for a different approach from checking whether someone notices a filter. I also make the study’s limits explicit so its findings are used for the question it can actually answer.",
        example: { slug: 'homegenius', text: "In Homegenius, competitive analysis helped me see which home-search conventions buyers would already know. That gave me a starting point for the guided experience without assuming our users needed an unfamiliar interaction." },
      },
      {
        title: 'Observe decisions within realistic tasks',
        text: "I give people a task without explaining the path I expect them to take. The hesitation before a click often tells me more than a general preference. I follow up on what someone was trying to understand, with enough attention to their context to avoid treating every difficulty as the same problem.",
        example: { slug: 'webmd-search', text: "For WebMD Search, I ran unmoderated usability testing with 15 participants across desktop and mobile. I watched how people searched for health information and decided which result to open." },
      },
      {
        title: 'Synthesize patterns without losing their evidence',
        text: "I group observations that appear to describe the same difficulty, then check them against the original sessions. A theme is useful only if I can explain what supports it. I keep contradictory observations visible because they may reveal a difference in context that the first interpretation missed.",
        example: { slug: 'webmd-pharma', text: "The pharmaceutical research produced about 300 data points, which I grouped into four recurring themes. That gave the team a way to work through the findings without losing the observations behind them." },
      },
      {
        title: 'Carry findings into design and the next study',
        text: "I explain the observation behind a proposed change so the team can question the connection. A research finding tells us where to investigate; it does not establish that the first design idea will work. I use the next evaluation to find out whether that response addresses the original difficulty.",
        example: { slug: 'webmd-search', text: "In WebMD Search, difficulty scanning the page led me to reconsider the hierarchy. The case study follows that reasoning into the design, rather than presenting the redesign as a separate exercise." },
      },
    ],
    outcomes: ['A research question and study plan connected to a product decision.', 'Evidence-backed themes with the study’s limitations made clear.', 'Prioritized design opportunities and questions for further evaluation.'],
    related: ['product-strategy', 'interaction-design'], skills: ['ux-research', 'product-design'],
  },
  {
    slug: 'interaction-design',
    intro: "I think about interaction design as the conversation a product has with someone trying to get something done. Each action should leave them able to understand what happened. I work through that conversation as a flow before spending too much time on an individual screen.",
    steps: [
      {
        title: 'Map the task and its decision points',
        text: "I map what someone needs to know before they can make the next choice. That exposes questions we may be asking too early. I also follow what happens when they change their mind, because a flow that only works in one direction is not finished.",
        example: { slug: 'homegenius', text: 'Homegenius organizes buyer preferences into a guided sequence rather than exposing every search criterion at once. The case discusses which decisions deserve a step and how those steps support a later agent conversation.' },
      },
      {
        title: 'Make each action understandable in context',
        text: "I look at the action in the context where someone encounters it. A label that seems obvious in a design review may mean very little on its own. If a control needs a long explanation, I check whether the surrounding structure is asking the person to make sense of too much at once.",
        example: { slug: 'digi', text: 'Digi gives illustration browsing most of a compact plugin window and keeps controls secondary. The case emphasizes familiar Figma conventions and reducing the distance between finding an asset and using it.' },
      },
      {
        title: 'Help people recover when something goes wrong',
        text: "I work through an unsuccessful attempt as carefully as a successful one. If a search returns nothing, the person still has a question. The design needs to acknowledge what happened and offer a useful way to continue. A prototype helps the team examine that response before it becomes an implementation detail.",
        example: { slug: 'webmd-search', text: 'The WebMD Search narrative explicitly includes misspellings and empty-result states in its design decisions. It also uses content-type filters to give people a clearer way to narrow a broad query.' },
      },
      {
        title: 'Evaluate the flow across devices',
        text: "I test the task in the setting where someone will attempt it. A smaller screen may change what they notice first, even when the content stays the same. I use what we observe to revise the flow and work through the behavior with engineers, so we are agreeing on an interaction rather than just a picture.",
        example: { slug: 'webmd-pharma', text: "The pharmaceutical case shows how a shared hierarchy can work across desktop and mobile. The layout changes, but the person should still be able to recognize where to find the answer they came for." },
      },
    ],
    outcomes: ['A task flow with important decisions and alternative paths.', 'A prototype that lets someone try the task, including a way to recover when it fails.', 'Behavioral notes that support evaluation and implementation conversations.'],
    related: ['ux-research', 'prototyping-ai'], skills: ['ui-design', 'product-design'],
  },
  {
    slug: 'systems-thinking',
    intro: "A decision can look right on one screen and create a problem elsewhere in the product. I use systems thinking to follow those consequences. The work is often in understanding a relationship that the screen alone does not show.",
    steps: [
      {
        title: 'Map the relationships around the screen',
        text: "I ask where the information on a screen came from and what happens to it next. Repeated input can point to a broken connection between parts of a service. Following that connection helps me decide whether changing the interface is enough or whether the team needs to address a wider problem.",
        example: { slug: 'homegenius', text: 'Homegenius connects preference collection to an agent relationship. Its final handoff matters because the information gathered earlier should make the next conversation more useful; the wizard and agent connection form one journey.' },
      },
      {
        title: 'Build a shared language from smaller parts',
        text: "I start with a pattern that solves a real need, then show how it works in a complete experience. That gives the team a reference for reuse. A library is easier to question when people can see the relationship between a component and the work it is supposed to support.",
        example: { slug: 'atomic', text: 'Atomic follows a progression from atoms through molecules, organisms, templates, and pages. Its documentation makes those relationships visible so designers can understand how to combine and adapt the resource.' },
      },
      {
        title: 'Check consistency against real contexts',
        text: "I put a pattern under pressure before calling it reusable. Longer content or a different task may expose an assumption I did not notice in the original example. I want to understand whether a variation serves a real need before deciding it is an inconsistency to remove.",
        example: { slug: 'webmd-pharma', text: "In the pharmaceutical work, the same medication information needed to work across devices. I used a consistent hierarchy as the reference point while adapting how much the layout could show at once." },
      },
      {
        title: 'Plan for change and existing habits',
        text: "I ask how the next person will know when a pattern should change. Documentation needs to explain the reason behind it, not just show the current appearance. I also consider what existing users have already learned before replacing something that may be familiar to them.",
        example: { slug: 'associa', text: 'The Associa Book microsite preserved the printed table of contents and a downloadable PDF while creating a flexible digital resource. The case shows how an established content system can evolve without discarding what readers already understand.' },
      },
    ],
    outcomes: ['A map of important dependencies and handoffs.', 'Reusable patterns with examples of valid variation.', 'Documentation that helps the experience remain coherent as it changes.'],
    related: ['product-strategy', 'collaboration'], skills: ['design-systems', 'service-design'],
  },
  {
    slug: 'collaboration',
    intro: "I want people to understand the problem well enough to challenge my answer to it. That means bringing colleagues into the work while there is still room to change direction. A review is more useful when it exposes something I could not have seen from my own perspective.",
    steps: [
      {
        title: 'Bring the right knowledge into the problem',
        text: "I find out who has dealt with the problem before and ask what they learned. Different accounts often reveal that the team is working from different assumptions. Getting those differences into the conversation early helps us avoid polishing a design for a problem we have not agreed on.",
        example: { slug: 'associa', text: "At Associa, conversations with the people who produced and used the printed book established why familiar navigation mattered. They also made clear that readers still needed the complete PDF." },
      },
      {
        title: 'Use concrete work to make reviews useful',
        text: "I take a specific question into a review. If we are deciding the structure of a flow, a rough version may give people more room to contribute than a polished screen. I explain what informed the direction and ask colleagues to look for what their experience tells them we may have missed.",
        example: { slug: 'associa', text: "The Associa work went through reviews before the Webflow build. That gave the team a chance to question the direction while it was still relatively easy to change." },
      },
      {
        title: 'Keep content and implementation in the conversation',
        text: "I work through representative content with the people responsible for building and maintaining the product. The discussion often reveals a dependency that was invisible in a static design. When an implementation question changes the experience, I stay involved in resolving it.",
        example: { slug: 'webmd-search', text: "WebMD Search required close work with Engineering and Editorial. How a result appears affects what someone thinks they will find after opening it, so the content decisions could not be separated from the interface." },
      },
      {
        title: 'Close the loop with shared learning',
        text: "I leave a record of why a decision changed so the next person does not have to reconstruct the discussion. After a test or a release, I bring what we learned back to the team. That gives us a reason to revisit the design when the evidence changes.",
        example: { slug: 'atomic', text: 'Atomic treats documentation as part of the resource, helping designers understand how components relate and how to combine them. A shared explanation makes a design contribution easier for someone else to reuse and build on.' },
      },
    ],
    outcomes: ['An agreed problem and a clear set of stakeholder considerations.', 'Reviews connected to specific decisions and recorded follow-up.', 'Shared design knowledge that supports implementation and future work.'],
    related: ['systems-thinking', 'prototyping-ai'], skills: ['design-ops', 'front-end-development'],
  },
  {
    slug: 'prototyping-ai',
    intro: "I use Claude and ChatGPT to prototype in the product’s actual codebase. Working with its frameworks lets me push a design while understanding what it asks of the implementation. The prototype gives engineering a head start and gives us a working experience to question while the design is still taking shape.",
    steps: [
      {
        title: 'Choose what the prototype needs to teach us',
        text: "I decide what could change my mind before making the prototype. If we are unsure about the order of questions, I build enough of that sequence for someone to try it. Simulating the rest of the product would add work without helping us answer that question.",
        example: { slug: 'homegenius', text: "The Homegenius flow lets a team try the question order from a buyer’s perspective. It is a way to examine whether the sequence makes sense before committing to every detail." },
      },
      {
        title: 'Use the lightest representation that answers the question',
        text: "I keep the prototype rough while we are still debating the structure. Detail earns its place when it affects what someone can understand or do. This makes it easier to change a direction that is not working instead of defending it because we have already polished it.",
        example: { slug: 'digi', text: 'Digi explores a compact illustration plugin where visual discovery takes priority over supporting controls. Its focused interface is a useful example of deciding what an interaction needs to communicate without expanding the product into a larger platform.' },
      },
      {
        title: 'Use the session to decide what to revise',
        text: "I watch someone attempt the task and ask about the moments that do not make sense to them. A request for a feature may be pointing to a difficulty that needs a different response. I revise what the session helps me understand and note what the prototype was unable to show.",
        example: { slug: 'atomic', text: "I spent two weeks iterating and testing Atomic before releasing it in the Figma Community. Trying the resource helped me question whether another designer would know how to pick it up and use it." },
      },
      {
        title: 'Prototype with the product’s framework in mind',
        text: "I give Claude or ChatGPT context about the relevant code and work through a focused change using the patterns already in the application. I try the result and review it with engineering. That makes room for a more ambitious design without leaving its technical implications for someone else to discover later.",
        example: { slug: 'webmd-search', text: "WebMD Search provides a useful reference for that judgment. A proposed change should address a difficulty observed in the study, such as people missing information while scanning results." },
      },
    ],
    outcomes: ['A prototype tied to a specific learning goal.', 'Observations and revisions that explain the next design decision.', "A working codebase prototype engineering can review and develop further."],
    related: ['interaction-design', 'collaboration'], skills: ['ai', 'custom-figma-plugins'],
    reading: { title: 'Enhancing Design Thinking Workshops with ChatGPT', href: 'https://medium.com/design-bootcamp/enhancing-design-thinking-workshops-with-chatgpt-a-new-era-of-collaborative-problem-solving-93ab8bc834cc' },
  },
]

export const approaches = details.map(detail => ({ ...approachIndex.find(item => item.slug === detail.slug)!, ...detail }))
