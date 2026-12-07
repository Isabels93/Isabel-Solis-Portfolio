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
    intro: 'The projects I’m drawn to usually have a lot going on: detailed information, several people involved, or a decision that feels hard to make. I like working through that complexity until the person using the product can see what to do next.',
    sections: [
      { title: 'Get clear on what someone is trying to do', text: 'Before I start drawing screens, I want to understand what brought someone to the product. A person searching WebMD may have a specific health question. A homebuyer may still be working out what they want. Those are different starting points, and they call for different experiences. I talk through the user’s needs, the business goals, and what the team can realistically build so we have a shared reason for the decisions ahead.' },
      { title: 'Make an idea concrete enough to question', text: 'A rough flow or prototype gives us something to react to together. We can see where a question feels premature, where information is missing, or where we’re asking someone to do too much. In Homegenius, guided questions helped buyers describe their preferences a step at a time. In WebMD Search, the work centered on helping people recognize a useful result. The design takes shape around those specific moments.' },
      { title: 'Follow the experience past that first screen', text: 'I keep looking at what happens before and after the part I’m designing. If someone finishes a wizard, what does the agent need to know? If they open a search result, does it match what they expected? Working through those questions with product and engineering helps me catch gaps between screens and make the whole experience feel more considered.' },
    ],
    projects: [
      { slug: 'webmd-search', note: 'WebMD had plenty of useful health information. I worked on helping people recognize the right result and feel clearer about what to open.' },
      { slug: 'homegenius', note: 'The Homegenius wizard gave buyers a way to work through their preferences before connecting with a local agent.' },
    ], related: ['ux-research', 'ui-design', 'service-design'],
  },
  {
    slug: 'ux-research',
    intro: 'People don’t always describe a problem the way they experience it. I use UX research to see where they hesitate, what they’re trying to figure out, and what would help them move forward. Those small moments often give me the most useful place to start.',
    sections: [
      { title: 'Watch what happens during a real task', text: 'For WebMD Search, I ran unmoderated usability tests with 15 participants on desktop and mobile. People looked for symptoms, conditions, medications, and treatments. I paid attention to how they chose a result, what they understood from it, and where they lost their place. Seeing those decisions as they happened helped me understand what the interface needed to explain more clearly.' },
      { title: 'Look for the pattern behind the comments', text: 'After a study, I work through the observations and look for things that keep coming up. In the pharmaceutical project, desktop and mobile testing, along with additional app research, gave me a lot to sort through. Grouping the findings into four themes helped me see which problems were connected. It also gave the team a clearer way to talk about what needed attention.' },
      { title: 'Bring the findings back into the design', text: 'I want the research to show up in the decisions we make. Someone missing an important control might lead me to change its placement. Confusion between result types might call for clearer labels or a different hierarchy. I bring the observations into reviews so the team can see why I’m proposing a change and decide what we should explore or test next.' },
    ],
    projects: [
      { slug: 'webmd-search', note: 'The search study helped me understand how people scanned health information and where clearer labels, filters, and hierarchy could help.' },
      { slug: 'webmd-pharma', note: 'Testing the medication experience showed where people needed help finding details, using the tools, and moving between sections.' },
    ], related: ['product-design', 'service-design', 'design-ops'],
  },
  {
    slug: 'ai',
    intro: 'AI is useful to me when it helps me get an idea out of my head and into a form I can question, test, or share. I use it to explore possibilities and work through details. I still need to understand why a direction makes sense for the person using it.',
    sections: [
      { title: 'Give an early idea somewhere to go', text: 'Sometimes I have a rough direction but need a few ways to look at it before I know what’s worth pursuing. I might use AI to work through a question, explore different wording, or make an early concept easier to discuss. I give it context about the task and the constraints, then keep refining the conversation as the idea becomes clearer.' },
      { title: 'Bring it into the conversation', text: 'I’ve written about using ChatGPT in design thinking workshops. It’s a good example of how I like to use AI with a team: introduce another way of looking at a problem, give people something to respond to, and see where the discussion goes. I care about which ideas help us understand the problem better and which ones are worth taking into a prototype.' },
      { title: 'Keep making the design decisions', text: 'A suggestion can sound convincing and still miss the point. I check it against what we know about users, the product, and the work already in place. My tool projects reflect that same attention to fit. With Digi, I focused on a small task inside Figma. With Atomic, I worked on reusable patterns. Both are useful references when I’m thinking about how assistance should fit into someone’s day.' },
    ],
    projects: [
      { slug: 'digi', note: 'Digi shows the kind of focused tool experience I’m interested in: helping a designer complete a task without interrupting the rest of their work.' },
      { slug: 'atomic', note: 'Atomic is a look at how I organize reusable patterns, which also gives me a consistent starting point when exploring ideas with AI.' },
    ], related: ['product-design', 'design-ops', 'custom-figma-plugins'],
    reading: { title: 'Enhancing Design Thinking Workshops with ChatGPT', href: 'https://medium.com/design-bootcamp/enhancing-design-thinking-workshops-with-chatgpt-a-new-era-of-collaborative-problem-solving-93ab8bc834cc' },
  },
  {
    slug: 'design-ops',
    intro: 'Good work gets harder when decisions are scattered and everyone has a different picture of what happens next. I like making the everyday work of design easier, whether that means organizing a library, explaining a pattern, or getting the right people into a review.',
    sections: [
      { title: 'Find the things that keep slowing people down', text: 'I start by looking at where a team spends time sorting things out. Maybe a component is hard to find, feedback arrives too late, or someone is missing the reason behind an earlier decision. I want to understand what’s happening before suggesting a change to the process. Sometimes a clearer explanation or a better-organized resource can resolve a recurring problem.' },
      { title: 'Make shared resources easier to pick up', text: 'With Atomic, I spent time on how designers would find their way through the system. The relationship between a basic element, a larger component, and a page should be understandable to someone opening the file for the first time. I treat documentation as part of that experience. It should help people choose a starting point and understand how they can adapt it.' },
      { title: 'Give people enough context to contribute', text: 'At Associa, the work moved through creative, peer, and executive reviews. I also mentored designers and helped build a collaborative environment. Those experiences reinforced how much a review depends on shared context. I try to make the problem, the reasoning, and the decisions still open for discussion clear enough that people can give useful feedback.' },
    ],
    projects: [
      { slug: 'atomic', note: 'Atomic brings the shared-resource side of design ops into view: organization, reusable components, and documentation that helps people get started.' },
      { slug: 'associa', note: 'The Associa project shows the work moving through research, stakeholder reviews, and implementation in Webflow.' },
    ], related: ['design-systems', 'ux-research', 'custom-figma-plugins'],
  },
  {
    slug: 'service-design',
    intro: 'For me, a service includes what happens before someone opens a screen and after they leave it. A buyer may finish a form and still need to speak with an agent. A patient may find a doctor and still need an appointment. I pay attention to those connections.',
    sections: [
      { title: 'Start with the situation someone is in', text: 'I want to know what a person has already done, what they know so far, and who else is involved. In Homegenius, buyers shared their location, budget, and property preferences before connecting with an agent. That information had a purpose beyond the wizard itself: helping the buyer begin the next conversation with some useful context already established.' },
      { title: 'Work through the handoffs', text: 'The awkward parts of a service often happen when someone moves from one step to another. In WebMD Care, finding a provider, comparing the options, and booking an appointment belong to the same task. I look at how the information supports each decision and what someone needs to continue. That means considering the search results, the provider profile, and the next action together.' },
      { title: 'Bring the people behind the service into the work', text: 'A journey map helps me put those steps in front of a team and talk through what happens between them. I ask where someone might have to repeat information, wait for a response, or work out who to contact. Discussing those moments with product, engineering, and business stakeholders helps me understand what the interface needs to support and where the wider service needs attention.' },
    ],
    projects: [
      { slug: 'homegenius', note: 'Homegenius connects a guided digital search with a conversation with a local agent. I designed the questions with that next step in mind.' },
      { slug: 'webmd-care', note: 'WebMD Care brings provider discovery and appointment booking into one experience, with information to help people make their choice along the way.' },
    ], related: ['ux-research', 'product-design', 'ui-design'],
  },
  {
    slug: 'html-css',
    intro: 'I like knowing how the things I design will actually behave in a browser. HTML and CSS help me work through layout, content, and responsive details with engineers while the design is still taking shape. It makes those conversations more concrete.',
    sections: [
      { title: 'Think about what happens when the content changes', text: 'A design needs to hold up when a title runs longer than expected, someone adds another item, or the same information moves onto a smaller screen. I think through those situations as I’m working on the layout. Understanding the structure behind an interface helps me ask better questions and explain which relationships need to stay consistent as the page adapts.' },
      { title: 'Take the work into a browser', text: 'For Associa, I built a microsite in Webflow after working through research, early concepts, and reviews. The navigation kept a connection to the printed book’s table of contents so familiar material stayed easy to find. Seeing the site running also made it possible to check the experience in Associa’s actual environment and catch issues that were harder to see in a design file.' },
      { title: 'Stay involved in the details', text: 'I use my technical understanding to work through the small decisions that come up during implementation: how a section responds, how a pattern can be reused, or how an interaction should feel. Digi adds another angle to that work through SVG illustrations and a Figma plugin interface. I enjoy understanding both the asset itself and how someone will use it in the product.' },
    ],
    projects: [
      { slug: 'associa', note: 'The Associa case follows the book’s move into a working Webflow site, including the content structure and reviews that shaped it.' },
      { slug: 'digi', note: 'Digi brings illustration assets and a small tool interface together. The case includes a look at the SVG material behind the illustrations.' },
    ], related: ['ui-design', 'design-systems', 'custom-figma-plugins'],
  },
  {
    slug: 'design-systems',
    intro: 'A useful design system saves you from having to solve the same small problem on every screen. With Atomic, I wanted to make it easy for designers to find a starting point, understand the pieces, and adapt them to the product they’re working on.',
    sections: [
      { title: 'Make the smaller decisions easier to reuse', text: 'I built Atomic around Atomic Design, moving from basic elements through components, larger patterns, and complete pages. I wanted the relationships to be clear as someone worked through the file. A designer should be able to see how a small element contributes to a bigger pattern and carry that understanding into the next screen they need to make.' },
      { title: 'Leave room for the product to have its own needs', text: 'A pattern that works well in one place may need to change somewhere else. I think through which parts of a system should stay consistent and where a variation makes sense. Atomic needed enough structure to help designers work from a common starting point, with room to adapt to different products. That balance was a big part of the work.' },
      { title: 'Help the next person understand how to use it', text: 'I pay attention to naming, organization, and the explanations around the components. Those details matter when someone else opens the file and starts making decisions. I released Atomic in the Figma Community after two weeks of iteration and testing. The project helped me think more carefully about how a system can give people confidence to build on it.' },
    ],
    projects: [
      { slug: 'atomic', note: 'Atomic is the clearest example of my design-system work, from the component structure to the documentation and Figma Community release.' },
      { slug: 'webmd-pharma', note: 'The pharmaceutical experience shows why consistent patterns matter when people need to move through detailed information on different devices.' },
    ], related: ['design-ops', 'ui-design', 'html-css'],
  },
  {
    slug: 'ui-design',
    intro: 'I care about the moment someone looks at a screen and understands where to start. Type, spacing, color, and layout all have a part in that. I use those details to help people find a useful result, notice an important piece of information, or recognize the control they need.',
    sections: [
      { title: 'Give the important information room to stand out', text: 'In WebMD Search, people needed to make sense of different kinds of results before choosing what to open. I worked on the relationship between the title, the supporting details, the content type, and the available controls. Getting those details right helps someone scan the page and understand what each result offers without having to open everything.' },
      { title: 'Let the interface support what someone came to do', text: 'For the SF Standard reading concept, I looked at the experience around an article. Someone might want to listen, look up a definition, or join the comments. I considered where those options would be useful and how they could stay close to the reading experience. I wanted the supporting features to feel easy to find while keeping the reporting at the center.' },
      { title: 'Work through the smaller-screen version', text: 'I think about how the task changes when someone picks up their phone. In the pharmaceutical project, people might be reading carefully on a desktop or quickly checking a detail on mobile. I looked at which information needed to remain prominent and how the controls should fit into each layout. I work through those details alongside the visual design so the experience feels considered on both.' },
    ],
    projects: [
      { slug: 'webmd-search', note: 'The WebMD Search case shows how I approached result types, supporting information, filters, and the overall hierarchy of a busy page.' },
      { slug: 'sf-standard', note: 'SF Standard is a reading-experience concept where I explored how features such as listening and definitions could sit alongside an article.' },
    ], related: ['product-design', 'design-systems', 'html-css'],
  },
  {
    slug: 'custom-figma-plugins',
    intro: 'Digi grew out of a familiar interruption: needing an illustration, leaving Figma to find one, and then getting it back into the file. I wanted that part of the job to feel simpler. That’s the kind of problem I enjoy solving with a small, focused tool.',
    sections: [
      { title: 'Find the task that keeps interrupting the work', text: 'I start by looking at what someone is repeatedly doing and where the extra steps are. With Digi, that meant following the path from needing an illustration to actually using it in a design. Keeping that whole task in view helped me decide what the plugin should do and where to keep its scope small.' },
      { title: 'Give the content most of the space', text: 'A plugin window doesn’t have much room, so I wanted the illustrations to be easy to browse. I kept the supporting controls secondary and worked with interaction patterns that felt familiar in Figma. I also considered the SVG assets themselves. The way an illustration is prepared and the way someone finds it both affect how useful the tool feels.' },
      { title: 'Choose a format that fits the job', text: 'Before I build a plugin, I think about whether the task really needs one. For Atomic, I made a Figma resource with reusable components and documentation that designers could work from directly. Comparing that approach with Digi helps me keep a tool’s scope sensible and make it easy for someone to get started.' },
    ],
    projects: [
      { slug: 'digi', note: 'Digi is my illustration plugin project. The case follows the workflow problem, the interface decisions, and the link to the Figma Community resource.' },
      { slug: 'atomic', note: 'Atomic takes a different form: a reusable Figma design-system resource that designers can open, understand, and adapt to their own work.' },
    ], related: ['design-ops', 'html-css', 'ai'],
  },
]

export const skills: Skill[] = skillDetails.map(detail => ({ ...skillIndex.find(item => item.slug === detail.slug)!, ...detail }))
