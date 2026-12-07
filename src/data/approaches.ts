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
    intro: 'Product strategy gives design a reason to exist beyond a new screen. I start by connecting the problem a person needs to solve with the outcome the organization wants and the constraints the team must work within. The aim is a focused direction: what deserves attention, what can wait, and what we need to learn before committing to a solution.',
    steps: [
      {
        title: 'Frame the decision before proposing features',
        text: 'I would begin by asking who the product is for, what they are trying to accomplish, and where the current experience gets in their way. I bring the user’s task and the business purpose into the same conversation, then write a problem statement the team can challenge. That statement should describe a difficulty people face rather than name the feature we already want to build. It becomes a reference point when competing ideas appear.',
        example: { slug: 'homegenius', text: 'Homegenius needed to gather useful buyer preferences without making the start of a home search feel like a long form. Connecting those preferences to a local agent gave the wizard a purpose beyond collecting answers.' },
      },
      {
        title: 'Find the opportunity in the existing journey',
        text: 'Next I examine how people arrive, what they already know, and the decisions between their starting point and a useful outcome. Research, existing product behavior, and stakeholder knowledge help distinguish a missing capability from an existing capability that is hard to find. I look for the moments where a clearer structure could help before adding more functionality. The output is a short set of opportunities tied to observable friction.',
        example: { slug: 'webmd-search', text: 'WebMD Search already had substantial health content. The case identifies scanning, unclear content types, and overlooked information as the opportunity, which directed the work toward hierarchy, filtering, and clearer result presentation.' },
      },
      {
        title: 'Make priorities and tradeoffs explicit',
        text: 'I compare possible directions against the problem, the available evidence, and delivery constraints. A useful discussion makes the cost of a choice visible: what it simplifies, what it introduces, and whose needs it serves. I would agree on a focused first direction with product and engineering, record important assumptions, and keep a clear explanation of why other ideas are deferred. Prioritization is more useful when the team can revisit its reasoning.',
        example: { slug: 'sf-standard', text: 'In the SF Standard concept, reader research favored easier reading, useful multimedia, and better discovery over adding every possible engagement feature. The exploration narrowed its focus rather than treating more features as the strategy.' },
      },
      {
        title: 'Turn the direction into something we can evaluate',
        text: 'A strategy needs a path to learning. I translate the direction into a flow, a prototype, and questions that would tell us whether the experience is helping. For a guided task, I would examine whether people understand each question, recognize progress, and can continue with useful context. Success measures should be agreed with the team and reviewed against a baseline; a proposed metric is not an outcome until it has been measured.',
        example: { slug: 'homegenius', text: 'The Homegenius case connects its direction to concrete decisions: one meaningful question at a time, less repeated input, visual location choices, and a more informed transition to an agent. Those decisions provide specific things a team can evaluate.' },
      },
    ],
    outcomes: ['A shared problem statement and a focused set of opportunities.', 'A documented explanation of priorities, constraints, and open assumptions.', 'A flow or prototype with clear questions for the next evaluation.'],
    related: ['ux-research', 'systems-thinking'], skills: ['product-design', 'service-design'],
  },
  {
    slug: 'ux-research',
    intro: 'I use research to make decisions less dependent on assumptions. The important part is connecting what we need to learn with the task people are actually trying to complete. My process moves from a focused question to observable behavior, then to findings the team can use. Different methods answer different questions, so I choose the method around the uncertainty rather than starting with a preferred research activity.',
    steps: [
      {
        title: 'Choose the uncertainty and the right method',
        text: 'I first clarify the decision the research should inform. Understanding an unfamiliar workflow calls for a different activity than evaluating whether people can use a proposed filter. I would agree on the audience, relevant context, and limitations of the study before recruiting or writing tasks. Existing information and competitive patterns can help frame questions, but they do not replace evidence about the people using this particular experience.',
        example: { slug: 'homegenius', text: 'The Homegenius narrative describes secondary research and competitive analysis across established home-search products. That work helped identify familiar search conventions, the importance of location, and an opportunity for a more guided experience.' },
      },
      {
        title: 'Observe decisions within realistic tasks',
        text: 'I write tasks that let participants show how they understand an experience without instructing them through the intended solution. I pay attention to hesitation, interpretation, navigation, and the information they use to decide what to do next. Device and context matter: a person scanning on a phone may approach the same information differently on a desktop. Preferences can be useful context, but I look for the behavior behind them.',
        example: { slug: 'webmd-search', text: 'For WebMD Search, the case documents unmoderated usability testing with 15 participants on desktop and mobile. Tasks involved symptoms, conditions, medications, and treatments, with attention to relevance, navigation, and comprehension.' },
      },
      {
        title: 'Synthesize patterns without losing their evidence',
        text: 'After collecting observations, I group recurring difficulties and separate what participants did from my interpretation of why it happened. Each theme should retain a connection to the original evidence, including contradictions and limits. I would distinguish a repeated obstacle from an isolated comment, then consider the effect on the task. The goal is a useful explanation of the problem rather than a long inventory of quotes.',
        example: { slug: 'webmd-pharma', text: 'The pharmaceutical case describes desktop and mobile usability testing and additional app research that produced about 300 data points, grouped into four recurring themes. Those themes informed the treatment of navigation, dense content, imagery, and supporting tools.' },
      },
      {
        title: 'Carry findings into design and the next study',
        text: 'I turn findings into opportunities the team can act on and explain the connection between each opportunity and its evidence. We can then prioritize changes and use a prototype to examine the most important unresolved questions. A finding does not prove that a proposed design will work; the next evaluation should test that relationship. I would share what we learned, what remains uncertain, and what decision the evidence supports now.',
        example: { slug: 'webmd-search', text: 'The case links difficult scanning to stronger hierarchy, requests for organization to content-type filters, and overlooked information to clearer entry points. That trace from observation to design direction makes the reasoning reviewable.' },
      },
    ],
    outcomes: ['A research question and study plan connected to a product decision.', 'Evidence-backed themes with the study’s limitations made clear.', 'Prioritized design opportunities and questions for further evaluation.'],
    related: ['product-strategy', 'interaction-design'], skills: ['ux-research', 'product-design'],
  },
  {
    slug: 'interaction-design',
    intro: 'Interaction design is about what happens between intention and outcome. I consider the decisions, controls, feedback, and recovery paths that let someone move through a task with confidence. I start with the flow before polishing an individual screen, then look at whether each interaction feels understandable in the product and device where it will be used.',
    steps: [
      {
        title: 'Map the task and its decision points',
        text: 'I sketch the starting point, the intended outcome, and the choices in between. This makes dependencies visible: what information is necessary now, what can wait, and where a person may need to go back. I include alternative paths rather than drawing only a successful journey. A flow helps the team discuss the structure of the experience before a polished interface makes one solution feel settled.',
        example: { slug: 'homegenius', text: 'Homegenius organizes buyer preferences into a guided sequence rather than exposing every search criterion at once. The case discusses which decisions deserve a step and how those steps support a later agent conversation.' },
      },
      {
        title: 'Make each action understandable in context',
        text: 'For each step, I consider the label, the available choices, and the information needed to choose. I use familiar patterns when they fit the task and avoid adding a new interaction language without a clear reason. Hierarchy should show what is primary and what is supporting. If an interaction requires a lengthy explanation, I would revisit the structure and the relationship between the action and its surrounding content.',
        example: { slug: 'digi', text: 'Digi gives illustration browsing most of a compact plugin window and keeps controls secondary. The case emphasizes familiar Figma conventions and reducing the distance between finding an asset and using it.' },
      },
      {
        title: 'Design progress, feedback, and recovery',
        text: 'I work through what the interface shows after an action, when information is missing, and when a person needs to correct a choice. Empty results, mistakes, and returning visits are part of the task. In a prototype, I would include the states needed to discuss those situations, then review labels, keyboard behavior, focus, and feedback with the team. People should be able to understand what happened and how to continue.',
        example: { slug: 'webmd-search', text: 'The WebMD Search narrative explicitly includes misspellings and empty-result states in its design decisions. It also uses content-type filters to give people a clearer way to narrow a broad query.' },
      },
      {
        title: 'Evaluate the flow across devices',
        text: 'I would test whether people can complete representative tasks and explain the information they encounter. A responsive interaction needs more than a smaller layout: content order, controls, and the amount shown at once should support the device context. I bring observed difficulties back into the flow, revise the relevant states, and review the result with engineering so the behavior is clear beyond a single design-file screenshot.',
        example: { slug: 'webmd-pharma', text: 'The pharmaceutical redesign keeps a consistent information hierarchy while adapting to desktop and mobile contexts. Its emphasis on scanning and finding useful tools provides a concrete example of interaction and content structure working together.' },
      },
    ],
    outcomes: ['A task flow with important decisions and alternative paths.', 'A prototype covering key actions, feedback, and recovery states.', 'Behavioral notes that support evaluation and implementation conversations.'],
    related: ['ux-research', 'prototyping-ai'], skills: ['ui-design', 'product-design'],
  },
  {
    slug: 'systems-thinking',
    intro: 'A product is a set of relationships between people, information, components, and services. I use systems thinking to understand how a local design decision affects that larger experience. The aim is to make patterns reusable where they help, allow variation where it matters, and keep a change on one screen from creating an unexpected problem somewhere else.',
    steps: [
      {
        title: 'Map the relationships around the screen',
        text: 'I begin by identifying what the interface depends on and what depends on it. That includes content, people, prior steps, and the next part of the journey. I would ask where information is created, repeated, or handed to someone else. This helps reveal whether a problem belongs to one component or to the relationship between several touchpoints. The boundary of the design task should follow the user’s need, not only the screen being redesigned.',
        example: { slug: 'homegenius', text: 'Homegenius connects preference collection to an agent relationship. Its final handoff matters because the information gathered earlier should make the next conversation more useful; the wizard and agent connection form one journey.' },
      },
      {
        title: 'Build a shared language from smaller parts',
        text: 'I look for recurring structures and decide which relationships should be consistent. Components need a clear purpose, but they also need to work together in larger patterns. I would establish a small foundation and show how it becomes a complete experience before expanding a library. This gives designers and engineers a common reference for discussing reuse instead of treating every screen as a new collection of unrelated choices.',
        example: { slug: 'atomic', text: 'Atomic follows a progression from atoms through molecules, organisms, templates, and pages. Its documentation makes those relationships visible so designers can understand how to combine and adapt the resource.' },
      },
      {
        title: 'Check consistency against real contexts',
        text: 'I would apply a pattern to different content, devices, and task states before assuming it is reusable. A useful system supports the same underlying meaning while adapting its presentation. I look for exceptions that reveal a missing rule and for variations that solve a legitimate user need. The question is whether the pattern helps people understand the product, not whether every instance can be made visually identical.',
        example: { slug: 'webmd-pharma', text: 'The pharmaceutical case connects medication content, imagery, search, and supporting tools across desktop and mobile. A consistent hierarchy gives those pieces a relationship while allowing the presentation to suit different contexts.' },
      },
      {
        title: 'Plan for change and existing habits',
        text: 'I consider how content and workflows will evolve after the first release. Documentation should explain the reason for a pattern, where it applies, and what would justify changing it. Existing user knowledge is also part of the system: replacing a familiar structure can create work for everyone using it. I would review proposed changes against both future needs and the habits the current experience already supports.',
        example: { slug: 'associa', text: 'The Associa Book microsite preserved the printed table of contents and a downloadable PDF while creating a flexible digital resource. The case shows how an established content system can evolve without discarding what readers already understand.' },
      },
    ],
    outcomes: ['A map of important dependencies and handoffs.', 'Reusable patterns with examples of valid variation.', 'Documentation that helps the experience remain coherent as it changes.'],
    related: ['product-strategy', 'collaboration'], skills: ['design-systems', 'service-design'],
  },
  {
    slug: 'collaboration',
    intro: 'I approach collaboration as a way to make better decisions together. Product, engineering, content, and business stakeholders each see constraints and opportunities that a design file alone cannot explain. I want those perspectives to shape the work early, with a clear record of what we are solving, why a direction was chosen, and what still needs attention.',
    steps: [
      {
        title: 'Bring the right knowledge into the problem',
        text: 'I start by learning who understands the customer, the content, the business need, and the implementation environment. I would ask each person what is essential, what has been tried, and where the current experience creates friction. The goal is a shared picture of the problem, including disagreements. Making those differences visible early is more useful than discovering late in the project that people were solving different problems.',
        example: { slug: 'associa', text: 'The Associa Book work began with executives, project managers, print designers, sales associates, and other internal stakeholders. Their knowledge identified the importance of familiar navigation and continued access to the complete PDF.' },
      },
      {
        title: 'Use concrete work to make reviews useful',
        text: 'I bring a flow or an early concept to a review with a clear question. Feedback is easier to use when the group knows which decision is open and which constraints already apply. I explain the evidence behind the direction, ask people to identify risks from their own area, and capture what changes as a result. Review fidelity should fit the question; a structural decision rarely needs a fully polished screen.',
        example: { slug: 'associa', text: 'The case describes progressing from personas and low-fidelity concepts into creative, peer, and executive reviews before the Webflow build. That sequence provides opportunities to discuss the direction before implementation.' },
      },
      {
        title: 'Keep content and implementation in the conversation',
        text: 'I work through how the design will behave with real content and in the environment where people will use it. Engineering can reveal technical dependencies, while content partners can explain meaning, maintenance, and editorial needs. I would review representative states together and make the behavior explicit. Questions discovered during implementation should return to the design conversation rather than being treated as someone else’s problem.',
        example: { slug: 'webmd-search', text: 'The WebMD Search reflection emphasizes collaboration with Product, Engineering, and Editorial. Result hierarchy, content types, and the distinction between editorial information and advertising involve both interface and content decisions.' },
      },
      {
        title: 'Close the loop with shared learning',
        text: 'I would share what changed, the reason for the change, and the remaining questions in a form the next person can use. A decision log, annotated flow, or small set of examples can prevent a team from repeatedly reopening the same discussion. After release or evaluation, I bring new evidence back to the group so it can inform the next iteration. Collaboration continues through learning and maintenance.',
        example: { slug: 'atomic', text: 'Atomic treats documentation as part of the resource, helping designers understand how components relate and how to combine them. A shared explanation makes a design contribution easier for someone else to reuse and build on.' },
      },
    ],
    outcomes: ['An agreed problem and a clear set of stakeholder considerations.', 'Reviews connected to specific decisions and recorded follow-up.', 'Shared design knowledge that supports implementation and future work.'],
    related: ['systems-thinking', 'prototyping-ai'], skills: ['design-ops', 'html-css'],
  },
  {
    slug: 'prototyping-ai',
    intro: 'A prototype makes a question concrete enough to discuss or test. I use it to learn about a flow, an interaction, or an assumption before a team commits to building the complete experience. I approach AI assistance with the same focus: it can help explore questions and alternatives, while research, product constraints, and human judgment guide the decisions. The case examples below show the prototyping and tool-design work behind that approach.',
    steps: [
      {
        title: 'Choose what the prototype needs to teach us',
        text: 'I first name the uncertainty. Are we checking the order of questions, whether an action is discoverable, or whether a person can understand the information on a screen? I would identify a representative task and what observation could change the design. This keeps the prototype focused and avoids spending time simulating details that will not help answer the question. A useful prototype creates a learning opportunity rather than only demonstrating an idea.',
        example: { slug: 'homegenius', text: 'Homegenius makes question order, repeated input, and location choices tangible through a guided flow. Those decisions give a prototype specific things to explore before treating the entire buyer journey as settled.' },
      },
      {
        title: 'Use the lightest representation that answers the question',
        text: 'I would begin with a sketch or a low-fidelity flow when the structure is still open, then add interaction and visual detail where they affect understanding. The important behavior should be believable enough to evaluate, including the relevant state changes. I keep the surrounding work deliberately limited so the team can revise the idea quickly. Fidelity is a tool for learning, not a measure of how finished the design must look.',
        example: { slug: 'digi', text: 'Digi explores a compact illustration plugin where visual discovery takes priority over supporting controls. Its focused interface is a useful example of deciding what an interaction needs to communicate without expanding the product into a larger platform.' },
      },
      {
        title: 'Observe, revise, and make the next question explicit',
        text: 'I would put the prototype in front of the relevant people, observe how they approach the task, and revise the parts that create confusion. Feedback needs interpretation: a request for a feature may point to a problem that a simpler change can solve. I record what was learned and what the prototype could not represent. That makes it easier to decide whether the next step is another iteration, a different test, or implementation.',
        example: { slug: 'atomic', text: 'Atomic’s reflection describes two weeks of iteration and testing before its Figma Community release. The work focused on making the system understandable, reusable, and flexible, which offers a concrete example of refining a design resource through iteration.' },
      },
      {
        title: 'Give AI-assisted exploration clear boundaries',
        text: 'For AI assistance, I would start with an explicit question and use generated material as something to examine. It can help draft alternatives or questions for a workshop, but I would check the results against the task, the evidence, and the team’s constraints. I would avoid placing confidential research in an unapproved tool or treating generated statements as user findings. The useful output is a better question or a direction worth testing.',
        example: { slug: 'webmd-search', text: 'WebMD Search shows the kind of evidence that should anchor evaluation: observed difficulties with scanning, content types, and navigation. Those findings provide concrete criteria for judging a proposed design direction, including one explored with AI assistance.' },
      },
    ],
    outcomes: ['A prototype tied to a specific learning goal.', 'Observations and revisions that explain the next design decision.', 'Clear boundaries between generated suggestions, evidence, and approved design choices.'],
    related: ['interaction-design', 'collaboration'], skills: ['ai', 'custom-figma-plugins'],
    reading: { title: 'Enhancing Design Thinking Workshops with ChatGPT', href: 'https://medium.com/design-bootcamp/enhancing-design-thinking-workshops-with-chatgpt-a-new-era-of-collaborative-problem-solving-93ab8bc834cc' },
  },
]

export const approaches = details.map(detail => ({ ...approachIndex.find(item => item.slug === detail.slug)!, ...detail }))
