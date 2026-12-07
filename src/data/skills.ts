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
    intro: "AI helps me make an early idea concrete enough to question. I use the response as material to examine in the context of the product. A direction still needs a reason to make sense for the person who will use it.",
    sections: [
      { title: 'Give an early idea somewhere to go', text: "When I have been considering a problem for a while, I sometimes ask AI to approach it from another angle. The response can expose an assumption in my framing. I keep the useful part and question it further before taking it into the design." },
      { title: 'Bring it into the conversation', text: "I’ve written about using ChatGPT in design thinking workshops. It gives a group another possibility to react to, which can move a stalled discussion forward. I’m interested in what the conversation helps us understand, rather than how many ideas the tool produces." },
      { title: 'Keep making the design decisions', text: "A suggestion can sound convincing and still be wrong for the task. I compare it with the work already in place and ask what it would require from the person using the product. Digi is a useful reference: a small tool earns its place by fitting into the work someone is already doing." },
    ],
    projects: [
      { slug: 'digi', note: 'Digi shows the kind of focused tool experience I’m interested in: helping a designer complete a task without interrupting the rest of their work.' },
      { slug: 'atomic', note: 'Atomic is a look at how I organize reusable patterns, which also gives me a consistent starting point when exploring ideas with AI.' },
    ], related: ['product-design', 'design-ops', 'custom-figma-plugins'],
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
    ], related: ['design-systems', 'ux-research', 'custom-figma-plugins'],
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
    intro: "A useful design system saves the next designer from having to solve the same small problem again. With Atomic, I wanted someone opening the file to understand the foundation well enough to adapt it to their own product.",
    sections: [
      { title: 'Make the smaller decisions easier to reuse', text: "I built Atomic around Atomic Design. The resource follows a basic element into a larger pattern and ultimately a complete page, so the relationship is visible as someone works through the file. That structure gives a designer something they can carry into their next screen." },
      { title: 'Leave room for the product to have its own needs', text: 'A pattern that works well in one place may need to change somewhere else. I think through which parts of a system should stay consistent and where a variation makes sense. Atomic needed enough structure to help designers work from a common starting point, with room to adapt to different products. That balance was a big part of the work.' },
      { title: 'Help the next person understand how to use it', text: "I released Atomic in the Figma Community after two weeks of iteration and testing. During that work, I paid attention to where another designer might need an explanation. A component’s usefulness depends in part on whether someone can understand how to build on it." },
    ],
    projects: [
      { slug: 'atomic', note: 'Atomic is the clearest example of my design-system work, from the component structure to the documentation and Figma Community release.' },
      { slug: 'webmd-pharma', note: 'The pharmaceutical experience shows why consistent patterns matter when people need to move through detailed information on different devices.' },
    ], related: ['design-ops', 'ui-design', 'html-css'],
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
]

export const skills: Skill[] = skillDetails.map(detail => ({ ...skillIndex.find(item => item.slug === detail.slug)!, ...detail }))
