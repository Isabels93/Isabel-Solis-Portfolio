import skillIndex from './skill-index.json'

export type Skill = {
  slug: string
  label: string
  title: string
  description: string
  intro: string
  sections: { title: string; text: string }[]
  projects: { slug: string; note: string }[]
  related: string[]
  reading?: { title: string; href: string }
}

/** New service copy grounded in existing public portfolio evidence; no invented outcomes. */
const skillDetails: Omit<Skill, 'label' | 'title' | 'description'>[] = [
  {
    slug: 'product-design',
    intro: 'I bring product thinking, research, and interface design together to help people navigate complex decisions. My experience spans healthcare, real estate, membership, and other digital products where a clear next step matters as much as an attractive screen.',
    sections: [
      { title: 'Start with the decision a person needs to make', text: 'I look at the user’s task alongside business goals and technical constraints. In a search experience, the important question is how someone recognizes a relevant result and decides what to do next. In a home-search wizard, it is how a buyer can express preferences without facing every possible filter at once. Defining that decision gives the design work a concrete focus.' },
      { title: 'Connect research to interaction choices', text: 'Research becomes useful when it changes the design. I use journey mapping, information hierarchy, flows, and prototypes to explore how an experience could work. My case studies explain choices such as progressive questions, clearer content types, and the placement of contextual information. These are specific decisions a product team can discuss and evaluate.' },
      { title: 'Keep the whole product journey in view', text: 'A screen is part of a larger relationship between the customer, the product, and the organization providing it. I consider how people arrive, where they might lose context, and what support they need after completing a task. When discussing a new project, I want to understand the existing journey, the team’s constraints, and the evidence available to guide the next iteration.' },
    ],
    projects: [
      { slug: 'webmd-search', note: 'Follow the relationship between usability research, result hierarchy, and the decisions people make while looking for health information.' },
      { slug: 'homegenius', note: 'See how a guided home-search experience turns buyer preferences into a more structured path toward connecting with an agent.' },
    ], related: ['ux-research', 'ui-design', 'service-design'],
  },
  {
    slug: 'ux-research',
    intro: 'I use user experience (UX) research to understand how people approach a task, where they hesitate, and what information they need to continue. The goal is a clearer basis for design decisions, with findings connected to the experience a team is actually building.',
    sections: [
      { title: 'Study behavior in the context of a task', text: 'For WebMD Search, I carried out unmoderated usability testing with 15 participants across desktop and mobile. Participants searched for symptoms, conditions, medications, and treatments while giving feedback on relevance, navigation, and comprehension. Looking at the decisions within those tasks gave the research a more useful focus than a general preference for one visual direction.' },
      { title: 'Turn observations into a manageable set of themes', text: 'The pharmaceutical case describes desktop and mobile testing with 15 participants and additional app research that produced about 300 data points. Synthesis brought that material into four recurring themes. I use this kind of grouping to help a team see patterns without losing the connection to the observations that produced them.' },
      { title: 'Make the evidence useful to the design team', text: 'An observation should help explain a choice: a change in hierarchy, a clearer label, a different sequence, or an additional piece of context. I keep study scope separate from product impact. A participant count explains the research sample; the findings and the resulting design decisions explain what the team learned. A new engagement starts with the questions the team needs answered and the users it can reach.' },
    ],
    projects: [
      { slug: 'webmd-search', note: 'Review the tested search tasks, research themes, and the design direction they informed.' },
      { slug: 'webmd-pharma', note: 'Explore research across desktop and mobile and its connection to medication-information hierarchy.' },
    ], related: ['product-design', 'service-design', 'design-ops'],
  },
  {
    slug: 'ai',
    intro: 'My interest in artificial intelligence (AI) centers on how it can support the work of thinking, exploring, and collaborating. A useful design tool should help a team ask better questions and examine alternatives while keeping the designer responsible for the quality of the result.',
    sections: [
      { title: 'Use workshop questions as a starting point', text: 'My journal includes an article on using ChatGPT in design thinking workshops. It explores AI in the context of collaborative problem solving, rather than treating the presence of an AI feature as the outcome of a project. The workshop’s purpose, the participants, and the decision they need to make remain the starting points.' },
      { title: 'Bring product judgment to generated material', text: 'For an AI-assisted design conversation, I focus on what the output helps a team examine. Does it clarify an assumption, suggest a question worth testing, or make an alternative easier to discuss? Research and product context still matter when deciding which ideas deserve further exploration. Generated suggestions need evaluation before they become design requirements.' },
      { title: 'Connect tool exploration with practical workflows', text: 'I also build and document design resources. Digi provides a separate example of my interest in tools that fit an existing Figma workflow, while Atomic shows how I think about reusable design foundations. Those projects offer a way to discuss usability, structure, and adoption of a tool alongside the AI workshop writing. Together, they open a conversation about where assistance would be useful in a particular team’s process.' },
    ],
    projects: [
      { slug: 'digi', note: 'Explore the interaction and illustration workflow of a Figma plugin as an example of design-tool thinking.' },
      { slug: 'atomic', note: 'See how a reusable design resource makes structure and relationships easier for designers to understand.' },
    ], related: ['product-design', 'design-ops', 'custom-figma-plugins'],
    reading: { title: 'Enhancing Design Thinking Workshops with ChatGPT', href: 'https://medium.com/design-bootcamp/enhancing-design-thinking-workshops-with-chatgpt-a-new-era-of-collaborative-problem-solving-93ab8bc834cc' },
  },
  {
    slug: 'design-ops',
    intro: 'Design operations is about making good design work easier to repeat. I focus on the shared language, resources, and collaboration habits that help designers move from an idea to a decision other people can understand and build on.',
    sections: [
      { title: 'Make reusable resources understandable', text: 'A library is useful when people can find the right starting point and understand how its parts fit together. Atomic organizes a Figma resource around relationships between basic elements and larger components. Its documentation is part of the design problem: it helps designers understand what to reuse and where a pattern can adapt to a different product.' },
      { title: 'Give reviews a clear place in the process', text: 'The Associa case describes moving from personas and low-fidelity concepts into creative, peer, and executive reviews. That sequence makes it possible to discuss an experience before committing to the finished interface. The existing portfolio also describes mentoring designers and helping create a collaborative environment at Associa. I connect process discussions to the work a team needs to move forward.' },
      { title: 'Discuss the friction before adding a process', text: 'In a new team, I would start by understanding where work slows down or loses context. That might be inconsistent patterns, unclear review expectations, or knowledge that is difficult to reuse. The appropriate response depends on the problem. A shared resource, clearer documentation, or a better review conversation can be more useful than adding another layer of ceremony.' },
    ],
    projects: [
      { slug: 'atomic', note: 'Review the structure, documentation, and repeatability of a Figma design-system resource.' },
      { slug: 'associa', note: 'Follow a project through stakeholder reviews and Webflow implementation.' },
    ], related: ['design-systems', 'ux-research', 'custom-figma-plugins'],
  },
  {
    slug: 'service-design',
    intro: 'I look beyond an isolated interface to understand the journey surrounding it. A digital service often needs to connect information, decisions, and people. Designing those transitions helps a team see where a customer can lose context or need additional support.',
    sections: [
      { title: 'Trace the journey around the interface', text: 'In Homegenius, the digital experience gathers buyer preferences before connecting someone with a local real-estate agent. The transition to a person is part of the experience. The design question includes what the buyer has already told the product and how that information can make the next conversation more useful.' },
      { title: 'Consider discovery and the next step together', text: 'The WebMD Care case brings provider information, reviews, filtering, and appointment availability into one experience. Those touchpoints are related: finding a provider is valuable when a person can also understand the choice and continue toward an appointment. Looking at the whole task helps identify where separate pieces of information need to work together.' },
      { title: 'Make transitions a topic for collaboration', text: 'For a service-design discussion, I want to understand who participates in the journey and what happens before and after the digital task. Useful questions include where information is repeated, where responsibility changes, and where a customer needs reassurance. Journey mapping and product flows provide a way for design, product, and business stakeholders to examine those moments together.' },
    ],
    projects: [
      { slug: 'homegenius', note: 'Explore the connection between a guided digital search and the handoff to a real-estate agent.' },
      { slug: 'webmd-care', note: 'Review the relationship between finding a provider, understanding the options, and appointment booking.' },
    ], related: ['ux-research', 'product-design', 'ui-design'],
  },
  {
    slug: 'html-css',
    intro: 'Understanding how an interface is built helps me make more informed design decisions. HTML and CSS are part of my toolkit for thinking about structure, layout, responsiveness, and the relationship between a design file and an experience people can use.',
    sections: [
      { title: 'Think in structures that can adapt', text: 'When discussing an interface with engineering, I pay attention to how content is grouped and how the layout responds to different screen sizes. A useful design conversation goes beyond a single screenshot. It considers what happens when a label is longer, a section contains more content, or the same task moves between desktop and mobile.' },
      { title: 'Connect the design process to an implemented experience', text: 'The Associa project includes building a microsite in Webflow after research, low-fidelity concepts, and reviews. Its navigation retained a relationship to the printed book’s table of contents. This provides a concrete example of moving a design direction into a working site while considering how existing readers understand the content.' },
      { title: 'Understand the material behind design assets', text: 'Digi’s case includes SVG illustration source code and the workflow of a Figma illustration plugin. That work offers another connection between visual craft and the material used to deliver it. For a new project, I would use this technical understanding to discuss feasible interactions, reusable patterns, and the details that need attention during implementation review.' },
    ],
    projects: [
      { slug: 'associa', note: 'See the progression from content structure and design reviews to a Webflow staging site.' },
      { slug: 'digi', note: 'Explore SVG illustrations and the interface of a Figma tool.' },
    ], related: ['ui-design', 'design-systems', 'custom-figma-plugins'],
  },
  {
    slug: 'design-systems',
    intro: 'I think of a design system as a shared language for building products. Reusable components matter, but so does understanding how those components relate, what they are for, and how the system can adapt without becoming inconsistent.',
    sections: [
      { title: 'Build from the foundation outward', text: 'Atomic began with basic elements and built toward larger patterns using Atomic Design. Starting with those relationships makes it easier to understand why a component exists and how it should connect to the rest of the interface. The resource is organized to make that structure visible to the designers using it.' },
      { title: 'Balance consistency with room to adapt', text: 'A system can become difficult to use if it is either too rigid or too loosely defined. In the Atomic case, the central challenge was establishing enough structure to support consistency while leaving room for different product environments. That balance is a useful lens for discussing when to reuse a pattern and when a new variation needs a clear reason.' },
      { title: 'Treat documentation as part of the experience', text: 'The case describes documentation that helps designers navigate and combine the resource’s elements. Atomic was released in the Figma Community after two weeks of iteration and testing. For a team evaluating a design-system engagement, I would want to understand the existing patterns, who uses them, and where a shared foundation would resolve recurring design decisions.' },
    ],
    projects: [
      { slug: 'atomic', note: 'Read the full case for the system’s structure, documentation, iteration, and Figma Community release.' },
      { slug: 'webmd-pharma', note: 'Explore a separate dense-information product case to discuss how consistent hierarchy adapts across desktop and mobile.' },
    ], related: ['design-ops', 'ui-design', 'html-css'],
  },
  {
    slug: 'ui-design',
    intro: 'I use visual hierarchy, layout, typography, and interaction details to make a product’s next step easier to recognize. Interface design is most useful when those choices support the task and fit the kind of information a person is trying to understand.',
    sections: [
      { title: 'Design a hierarchy that supports scanning', text: 'The WebMD Search case examines how people scan results before choosing what to open. Clearer content types and a stronger hierarchy give the interface a way to explain what someone is looking at. I consider the relationship between titles, supporting details, controls, and the action a person is deciding whether to take.' },
      { title: 'Keep context close to the interaction', text: 'The SF Standard exploration looks at the reading experience around an article, including listening, definitions, and comments. It provides a way to discuss how an interface supports the surrounding task without overwhelming the main content. The case is presented as an idea with further testing discussed in the narrative; its value here is the reasoning behind the interface choices.' },
      { title: 'Consider the interface across devices', text: 'The pharmaceutical case describes maintaining a consistent information hierarchy while adapting to desktop and mobile behavior. Responsive UI design means considering how people use the product in each setting, rather than shrinking a desktop composition. In a new project, I would want to review the primary tasks, content density, and interface states alongside the visual direction.' },
    ],
    projects: [
      { slug: 'webmd-search', note: 'Review result hierarchy and the presentation of different kinds of health information.' },
      { slug: 'sf-standard', note: 'Explore a local-news reading concept and the interface decisions surrounding an article.' },
    ], related: ['product-design', 'design-systems', 'html-css'],
  },
  {
    slug: 'custom-figma-plugins',
    intro: 'I am interested in design tools that make a specific task easier inside a workflow designers already know. Digi, my illustration Figma plugin project, is a useful starting point for seeing how I approach a compact tool interface and a focused visual resource.',
    sections: [
      { title: 'Give the main task the space it needs', text: 'A plugin has limited space, so its hierarchy needs to be deliberate. Digi’s case describes giving illustrations most of the interface while keeping supporting controls secondary. The goal was to let a designer scan the available options and make a choice without spending unnecessary time learning an unfamiliar interaction model.' },
      { title: 'Connect the asset and the tool experience', text: 'The case includes SVG illustration source code as well as the plugin interface. Looking at both provides a more complete discussion of the tool: the material being offered and the way someone finds and uses it. A custom-tool engagement should begin with the repeated task, the assets involved, and the constraints of the environment where the tool will run.' },
      { title: 'Choose a reusable format that suits the problem', text: 'A plugin is one possible way to support a workflow. Atomic, a separate Figma Community design-system resource, demonstrates another approach based on reusable elements and documentation. Reviewing both projects helps distinguish a need for an interactive tool from a need for better shared design material. I use the task and the team’s workflow to guide that discussion.' },
    ],
    projects: [
      { slug: 'digi', note: 'Read the illustration-plugin case and follow its link to the existing Figma Community resource.' },
      { slug: 'atomic', note: 'Compare a reusable Figma design-system resource and its documentation.' },
    ], related: ['design-ops', 'html-css', 'ai'],
  },
]

export const skills: Skill[] = skillDetails.map(detail => ({ ...skillIndex.find(item => item.slug === detail.slug)!, ...detail }))
