import skillIndex from './skill-index.json'
import roleSkills from './role-skills.json'
import aiNativeSdlc from './ai-native-sdlc.json'

export type Skill = {
  slug: string
  label: string
  title: string
  description: string
  intro: string
  sections: { id?: string; title: string; text: string; references?: { title: string; href: string }[] }[]
  projects: { slug: string; note: string; section?: string }[]
  related: string[]
  reading?: { title: string; href: string }
  references?: { title: string; href: string; note?: string }[]
}

/** New service copy grounded in existing public portfolio evidence; no invented outcomes. */
const skillDetails: Omit<Skill, 'label' | 'title' | 'description'>[] = [
  {
    slug: 'product-design',
    intro: "I’m drawn to a product problem that takes some time to understand. Often the first request names a screen or a feature, while the difficulty sits somewhere else in the task. I like working through that gap with a team.",
    sections: [
      { title: 'Get clear on what someone is trying to do', text: "Before drawing screens, I want to understand what brought someone to the product. A person searching WebMD may have a specific question, while a homebuyer may still be working out what they want. Those starting points call for different experiences. I work with the team to decide what the design should help that person do." },
      { title: 'Make an idea concrete enough to question', text: "A rough flow gives us something to question together. We might discover that a question comes before someone is ready to answer it. In Homegenius, trying the sequence helped me consider how a buyer would describe their preferences a step at a time." },
      { title: 'Follow the experience past that first screen', text: 'I keep looking at what happens before and after the part I’m designing. If someone finishes a wizard, what does the agent need to know? If they open a search result, does it match what they expected? Working through those questions with product and engineering helps me catch gaps between screens and make the whole experience feel more considered.' },
    ],
    projects: [
      { slug: 'webmd-search', note: 'WebMD had plenty of useful health information. I worked on helping people recognize the right result and feel clearer about what to open.' },
      { slug: 'homegenius', note: 'The Homegenius wizard gave buyers a way to work through their preferences before connecting with a local agent.' },
    ], related: ['ux-research', 'ui-design', 'service-design'],
  },
  {
    slug: 'ux-research',
    intro: "People do not always describe a problem the way they experience it. Watching someone try a task helps me understand that difference. I use the moments where the experience stops making sense to decide what needs a closer look.",
    sections: [
      { title: 'Watch what happens during a real task', text: "For WebMD Search, I ran unmoderated usability tests with 15 participants on desktop and mobile. I watched how people chose a result while looking for health information. Their attempts showed me what the page needed to explain more clearly before they opened anything." },
      { title: 'Look for the pattern behind the comments', text: 'After a study, I work through the observations and look for things that keep coming up. In the pharmaceutical project, desktop and mobile testing, along with additional app research, gave me a lot to sort through. Grouping the findings into four themes helped me see which problems were connected. It also gave the team a clearer way to talk about what needed attention.' },
      { title: 'Bring the findings back into the design', text: 'I want the research to show up in the decisions we make. Someone missing an important control might lead me to change its placement. Confusion between result types might call for clearer labels or a different hierarchy. I bring the observations into reviews so the team can see why I’m proposing a change and decide what we should explore or test next.' },
    ],
    projects: [
      { slug: 'webmd-search', note: "The search study showed me where people struggled to recognize a useful result. The case follows those observations into the design direction." },
      { slug: 'webmd-pharma', note: "Testing the medication experience helped me see when someone had the right question but could not find a way into the relevant detail." },
    ], related: ['product-design', 'service-design', 'design-ops'],
  },
  {
    slug: 'ai',
    intro: "I use Claude and ChatGPT to prototype directly in the product’s codebase. Designing within its existing tech stack helps me explore what an interaction could become while understanding the framework it needs to work with. Engineers get a working starting point, and the design develops through what we learn from it.",
    sections: [
      { title: 'Explore within the actual codebase', text: "I start with the part of the product affected by a design question. Claude or ChatGPT helps me work through a version using the framework already in place. Trying that version can show where the experience needs a different approach, with the technical context available while I am still designing." },
      { title: 'Let the working prototype inform the design', text: "A working interaction makes a design discussion more specific. I can explore a more ambitious direction while seeing what it asks of the existing application. What we learn feeds back into the design. I also use ChatGPT in workshops to help a group explore a question before deciding what to prototype." },
      { title: 'Give engineering something to build on', text: "I keep the changes reviewable and explain the behavior we have explored. Engineers can develop the prototype further instead of reconstructing the interaction from static screens. The design still needs to work for the person using the product, so I keep that purpose visible as we review the code." },
    ],
    projects: [
      { slug: 'digi', note: 'Digi shows the kind of focused tool experience I’m interested in: helping a designer complete a task without interrupting the rest of their work.' },
      { slug: 'atomic', note: 'Atomic is a look at how I organize reusable patterns, which also gives me a consistent starting point when exploring ideas with AI.' },
    ], related: ['ai-native-sdlc', 'product-design', 'design-ops', 'custom-figma-plugins'],
    reading: { title: 'Enhancing Design Thinking Workshops with ChatGPT', href: 'https://medium.com/design-bootcamp/enhancing-design-thinking-workshops-with-chatgpt-a-new-era-of-collaborative-problem-solving-93ab8bc834cc' },
  },
  {
    slug: 'design-ops',
    intro: "Design work gets harder when people have to reconstruct the reason for every decision. I look for ways to make that context easier to find. A shared resource is useful when the next person can pick it up without needing its author beside them.",
    sections: [
      { title: 'Find the things that keep slowing people down', text: "I look at a recurring delay before proposing a process change. A review that comes too late may need a different response from a component that nobody can find. Understanding the cause helps me avoid adding another meeting or resource that does not solve the problem." },
      { title: 'Make shared resources easier to pick up', text: "With Atomic, I considered the designer opening the file for the first time. They needed to see how a basic element could become part of a complete page. I treated the documentation as part of that experience, so someone could understand the starting point and work out how to adapt it." },
      { title: 'Give people enough context to contribute', text: "At Associa, the work went through reviews with people who brought different perspectives to the project. Those discussions reinforced how much useful feedback depends on context. My mentoring work follows the same principle: helping someone explain a decision gives us a better way to examine it together." },
    ],
    projects: [
      { slug: 'atomic', note: "Atomic shows how I organize a resource so another designer can understand it and find a useful place to begin." },
      { slug: 'associa', note: "The Associa case follows the design through the reviews that shaped it and into the Webflow build." },
    ], related: ['ai-native-sdlc', 'design-systems', 'ux-research', 'custom-figma-plugins'],
  },
  {
    slug: 'service-design',
    intro: 'For me, a service includes what happens before someone opens a screen and after they leave it. A buyer may finish a form and still need to speak with an agent. A patient may find a doctor and still need an appointment. I pay attention to those connections.',
    sections: [
      { title: 'Start with the situation someone is in', text: "I ask what the next person in a service will need from the digital task. In Homegenius, a buyer’s answers should help an agent begin a useful conversation. That purpose shaped what I asked in the wizard and how the questions were sequenced." },
      { title: 'Work through the handoffs', text: "A patient does not experience finding a provider and booking an appointment as unrelated tasks. In WebMD Care, I considered how a choice made during the search should carry into the next action. The connection matters as much as either screen on its own." },
      { title: 'Bring the people behind the service into the work', text: "I use a journey map to bring a handoff into the conversation. A person may have to repeat information because two parts of the service do not connect. Working through that moment with the team helps me decide whether the interface can resolve it or the wider service needs to change." },
    ],
    projects: [
      { slug: 'homegenius', note: 'Homegenius connects a guided digital search with a conversation with a local agent. I designed the questions with that next step in mind.' },
      { slug: 'webmd-care', note: 'WebMD Care brings provider discovery and appointment booking into one experience, with information to help people make their choice along the way.' },
    ], related: ['ux-research', 'product-design', 'ui-design'],
  },
  {
    slug: 'html-css',
    intro: "I like knowing how a design will behave in the browser. Understanding HTML and CSS helps me work through a layout question with engineers while the direction is still open. It gives us a more specific discussion than comparing screenshots.",
    sections: [
      { title: 'Think about what happens when the content changes', text: "I try the content that is less convenient for the layout. A longer title can expose an assumption about how much room a section needs. Working through that example helps me decide which relationships should stay consistent as the screen changes size." },
      { title: 'Take the work into a browser', text: "For Associa, I carried the reviewed design into a Webflow microsite. Keeping a connection to the printed table of contents gave existing readers a familiar route into the material. Trying the site in Associa’s environment also revealed questions that were harder to see in the design file." },
      { title: 'Stay involved in the details', text: "Technical understanding helps me stay involved when implementation raises a design question. I can work through how a section responds to its content instead of only describing what looks different. Digi also brought that connection into view through the SVG assets inside a working Figma plugin." },
    ],
    projects: [
      { slug: 'associa', note: 'The Associa case follows the book’s move into a working Webflow site, including the content structure and reviews that shaped it.' },
      { slug: 'digi', note: 'Digi brings illustration assets and a small tool interface together. The case includes a look at the SVG material behind the illustrations.' },
    ], related: ['ui-design', 'design-systems', 'custom-figma-plugins'],
  },
  {
    slug: 'design-systems',
    intro: "The design-system conversation has changed because the work around it has changed. In the 2000s, shared patterns helped teams stop solving familiar interactions from scratch. By late 2025 and into 2026, agents could consult system guidance and help act on it. I see that as a change in what the system delivers, with consequences for how it is maintained and who needs to maintain it.",
    sections: [
      {"title": "2000s: sharing the knowledge behind an interaction", "text": "The roots of today’s design systems were visible in the pattern libraries of the 2000s. Yahoo released its Design Pattern Library on February 13, 2006, sharing guidance for interactions that appeared across its products. As web applications became more interactive, teams needed ways to carry a proven idea from one part of an experience to another.\n\nThe value was shared knowledge. A designer could understand why a pattern existed before adapting it. That matters to me because reuse has always involved more than a repeated visual treatment. It carries a decision about how an experience should behave.", "references": [{"title": "February 2006: Luke Wroblewski on Yahoo’s pattern library release", "href": "https://origin.lukew.com/ff/278/yahoo-design-pattern-library"}]},
      {"title": "2010s: the shared library becomes product infrastructure", "text": "Responsive design made a collection of fixed page templates harder to sustain. Atomic Design emerged in 2013 as a way to think about interfaces through the components that compose them. Salesforce’s Lightning Design System launch in August 2015 is another marker of this period: a shared foundation tied to building enterprise applications.\n\nAs products expanded across devices, dedicated system teams had a strong reason to exist. They could maintain a custom component library and coordinate its implementation across frameworks. Product teams gained a common starting point, while the system team absorbed work that would otherwise be repeated. The challenge became supporting that reuse without turning every product need into a queue for the central team.", "references": [{"title": "2013: the responsive-design context behind Atomic Design", "href": "https://atomicdesign.bradfrost.com/foreword/"}, {"title": "August 2015: Salesforce introduces Lightning Design System", "href": "https://www.salesforce.com/news/press-releases/2015/08/25/experience-the-future-of-crm-today-welcome-to-salesforce-lightning/"}]},
      {"title": "Early 2020s: keeping the system synchronized becomes the work", "text": "Once a system supports several products, keeping design and code aligned becomes an ongoing operational problem. A visual update has to reach each implementation, and someone needs to know which version is actually in use. Automation became increasingly useful for reducing that repeated coordination.\n\nFigma’s introduction of variables in June 2023 is a concrete milestone. A value could be reused and changed through a shared reference inside the design tool. The pressure behind this direction was practical: as systems supported more themes and platforms, manually keeping every copy aligned became harder to justify. The work was moving toward maintaining shared decisions that tools could carry through a workflow.", "references": [{"title": "June 2023: Figma introduces variables and Dev Mode", "href": "https://www.figma.com/blog/config-2023-recap/"}]},
      {"title": "Late 2025: the system becomes something an agent can consult", "text": "Several pieces came together during 2025. Figma announced its MCP server on June 4, giving agents access to design context. Anthropic introduced Agent Skills on October 16, then published the format as an open standard in December. By the end of the year, teams had more practical ways to give an agent both the source material and instructions for using it.\n\nMeanwhile, the Design Tokens Community Group announced its first stable specification on October 28. A shared format made token exchange less dependent on a particular tool. These developments addressed different parts of the same problem: useful automation needs reliable context. Generating an interface becomes more valuable when the agent can work from the components the company actually maintains.", "references": [{"title": "June 2025: Figma announces its MCP server", "href": "https://www.figma.com/blog/introducing-figma-mcp-server/"}, {"title": "October–December 2025: Anthropic introduces and opens Agent Skills", "href": "https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills"}, {"title": "October 2025: the first stable Design Tokens specification", "href": "https://lists.w3.org/Archives/Public/public-design-tokens/2025Oct/0003.html"}]},
      {"title": "2026: a design system can operate as an AI-driven product", "text": "By 2026, the direction is visible in the tools system teams are publishing. In September, Atlassian described delivering the same design-system guidance through a skill, an MCP server, and a command-line tool. The system can now help an agent find an appropriate component while someone is building, instead of relying on that person to locate and interpret every rule first.\n\nI see the next step as treating the system as an internal product with agents participating in its operation. Skilled maintainers can delegate repeatable work and support adoption at a scale that previously demanded more manual effort. A focused system may be viable with one or two skilled maintainers and contributions from product teams. Supporting several frameworks or a regulated environment creates different demands; the scope and the quality of the checks determine how small that core team can be.", "references": [{"title": "September 2026: Atlassian explains its agent-facing design-system tooling", "href": "https://www.atlassian.com/blog/ai-at-work/giving-ai-agents-design-system-context-from-the-terminal-what-we-learned-building-a-cli"}]},
      {"title": "The foundation still needs a clear owner", "text": "That shift changes how much of the upkeep can be delegated. It also makes the quality of the source material more consequential. An agent needs to know which component is current and when a variation is appropriate. If those decisions live only in someone’s memory, generated work will reflect the gaps.\n\nI would start by making the connection between design and implementation explicit. A Figma component should lead to the production component it represents, with guidance about its intended use. Code Connect can supply that mapping to agents through Figma’s MCP server. That gives the agent an existing implementation to work from instead of asking it to recreate the appearance.", "references": [{"title": "Figma: how Code Connect links design to production components", "href": "https://developers.figma.com/docs/code-connect/"}]},
      {"title": "Keep the meaning intact across frameworks", "text": "A token should express a decision a team can understand. A semantic name such as focus-ring gives an implementation a purpose to preserve, even when its value changes between themes. I would separate that intent from the raw value so a brand update does not require each product team to reinterpret the design.\n\nThe same principle applies to components. A web implementation and a native implementation can look slightly different while supporting the same interaction. They need a shared expectation for behavior, including what happens when someone uses a keyboard or assistive technology. Versioned releases give adopters a way to understand what changed and decide when to migrate. Agents can help prepare those migrations, with checks against each supported implementation."},
      {"title": "Turn maintenance knowledge into skills an agent can use", "text": "I think of a skill as a reusable set of instructions for a particular job. For system maintenance, it could explain how to change a token and trace the effect through the library. An agent can follow that process to prepare a change for review. The instructions should also explain when to stop and ask the maintainer a question.\n\nFor example, a request to adjust focus styling should begin with the existing token and the components that depend on it. The agent could propose the change with a comparison showing its effect. I would want keyboard behavior checked alongside the appearance before a maintainer approves the release. That is a more useful form of automation than generating another component that bypasses the system.", "references": [{"title": "Agent Skills: how reusable agent workflows are structured", "href": "https://agentskills.io/home"}]},
      {"title": "Give adopters help where they are already working", "text": "A designer should be able to describe the interaction they need and get help finding the appropriate pattern. A developer should be able to ask how to implement it without searching through every page of documentation. Adoption skills can guide both toward the same approved component and explain the choice in the context of their task.\n\nI would make those skills useful for an exception as well. When the library does not cover a need, the agent should surface that gap and help prepare a contribution. It should not quietly invent a variation that the next team will struggle to recognize. The goal is to make correct use easier without expecting every adopter to become an expert in the whole system.", "references": [{"title": "Atlassian: giving agents access to design-system guidance", "href": "https://www.atlassian.com/blog/ai-at-work/giving-ai-agents-design-system-context-from-the-terminal-what-we-learned-building-a-cli"}]},
      {"title": "Bring design and development into the same iteration", "text": "This is also why the AI-assisted software development lifecycle, or AI SDLC, matters to the system. I use Claude and ChatGPT to prototype in the product’s actual codebase, with its frameworks shaping the design as I explore it. Engineering can review working changes and build on them, while what we learn in code feeds back into the next design decision.\n\nThe design system gives that iteration a common foundation. Reusing its components helps me understand where a new experience can follow an established pattern and where it needs to push further. The prototype gives development a head start, with the technical implications available during design. Evidence from people using the product still informs what we decide to ship.", "references": [{"title": "AWS: AI-driven development with human oversight", "href": "https://aws.amazon.com/blogs/devops/ai-driven-development-life-cycle/"}]},
      {"title": "Judge the system by what happens after adoption", "text": "A growing component count tells me very little about whether a system is helping. I want to know where teams keep making their own version of a pattern and what drove that decision. If an adopter needs a meeting to use a common component correctly, that is a reason to revisit the guidance or the component itself.\n\nWith agent-assisted adoption, I would also review the proposed implementations. Repeated mistakes can reveal a missing rule or a weak connection between the library and its code. Those observations should feed back into the skills and the system. Maintaining the instructions becomes part of maintaining the product."},
    ],
    projects: [
      { slug: 'atomic', section: 'designing-the-system', note: 'I built Atomic around Atomic Design, following basic elements into larger patterns and complete pages. The structure gives another designer a foundation they can understand and adapt. I released it in the Figma Community after two weeks of iteration and testing. It gives this discussion a concrete library example; the agent workflows above describe how I would extend that approach today.' },
      { slug: 'webmd-pharma', section: 'from-design-to-live-product', note: 'The pharmaceutical experience shows what reusable patterns need to support in practice. Someone moving through detailed medication information needs familiar behavior across devices. That is the kind of product context I would use to judge whether a system is serving its adopters well.' },
    ], related: ['ai-native-sdlc', 'design-ops', 'ai', 'custom-figma-plugins', 'ui-design', 'html-css'],
    references: [
      { title: 'Adobe Spectrum: bring the system into the assistant', note: 'Spectrum provides an Agent Skill and an MCP server for access to its official design-system data. It is a concrete example of making the system available inside an assistant, so an adopter can consult the source while working.', href: 'https://spectrum.adobe.com/support/ai-resource-guide' },
      { title: 'Atlassian: several ways to reach the same guidance', note: 'Atlassian describes a shared source of design-system content delivered through a skill, an MCP server, and a command-line tool. The useful idea is maintaining the guidance together, then making it accessible in the environment where an agent is running.', href: 'https://www.atlassian.com/blog/ai-at-work/giving-ai-agents-design-system-context-from-the-terminal-what-we-learned-building-a-cli' },
      { title: 'Storybook: test what the agent builds', note: 'Storybook’s MCP tooling can help an agent use existing components and run their tests. Accessibility checks depend on how testing is configured. This gives a component change something concrete to pass before a maintainer reviews it. These AI capabilities are currently in preview.', href: 'https://storybook.js.org/docs/10/ai/mcp/overview' },
    ],
  },
  {
    slug: 'ui-design',
    intro: "I care about the moment someone looks at a screen and knows where to start. The visual decisions should help that happen. I refine the hierarchy around what the person needs to notice, rather than treating every element as equally important.",
    sections: [
      { title: 'Give the important information room to stand out', text: "In WebMD Search, I looked at what someone could learn about a result before opening it. The title needed support from the way the content type was presented. Working through that relationship helped me decide what the results page needed to make noticeable." },
      { title: 'Let the interface support what someone came to do', text: "For the SF Standard concept, I explored what listening could offer someone following a story. The option needed to be easy to find without competing with the reporting. I considered it as part of the reading experience rather than as another feature to display." },
      { title: 'Work through the smaller-screen version', text: 'I think about how the task changes when someone picks up their phone. In the pharmaceutical project, people might be reading carefully on a desktop or quickly checking a detail on mobile. I looked at which information needed to remain prominent and how the controls should fit into each layout. I work through those details alongside the visual design so the experience feels considered on both.' },
    ],
    projects: [
      { slug: 'webmd-search', note: "WebMD Search shows how I decided what someone needed to recognize while scanning the results page." },
      { slug: 'sf-standard', note: 'SF Standard is a reading-experience concept where I explored how features such as listening and definitions could sit alongside an article.' },
    ], related: ['product-design', 'design-systems', 'html-css'],
  },
  {
    slug: 'custom-figma-plugins',
    intro: "Digi grew out of an interruption I knew well: leaving Figma to find an illustration. I wanted to keep that task close to the design work already happening. A small tool seemed more appropriate than asking someone to adopt another workflow.",
    sections: [
      { title: 'Find the task that keeps interrupting the work', text: 'I start by looking at what someone is repeatedly doing and where the extra steps are. With Digi, that meant following the path from needing an illustration to actually using it in a design. Keeping that whole task in view helped me decide what the plugin should do and where to keep its scope small.' },
      { title: 'Give the content most of the space', text: 'A plugin window doesn’t have much room, so I wanted the illustrations to be easy to browse. I kept the supporting controls secondary and worked with interaction patterns that felt familiar in Figma. I also considered the SVG assets themselves. The way an illustration is prepared and the way someone finds it both affect how useful the tool feels.' },
      { title: 'Choose a format that fits the job', text: 'Before I build a plugin, I think about whether the task really needs one. For Atomic, I made a Figma resource with reusable components and documentation that designers could work from directly. Comparing that approach with Digi helps me keep a tool’s scope sensible and make it easy for someone to get started.' },
    ],
    projects: [
      { slug: 'digi', note: "The Digi case follows the interruption that prompted the plugin into the decisions behind its interface." },
      { slug: 'atomic', note: "Atomic is a Figma resource rather than a plugin. It shows why a different format made sense for a different kind of design task." },
    ], related: ['design-ops', 'html-css', 'ai'],
  },
  aiNativeSdlc,
  ...roleSkills,
]

export const skills: Skill[] = skillDetails.map(detail => ({ ...skillIndex.find(item => item.slug === detail.slug)!, ...detail }))
