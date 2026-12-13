import { normalizePath, publicPages } from './routes'

/** Ollie speaks as a guide to Isabel's work, never as its author. */
const starters: Record<string, string> = {
  '/portfolio/artificial-intelligence': 'I’d start with the design question behind the code. You can follow Isabel’s AI-assisted delivery practice, or look inside how my conversation and Cloudflare backend work.',
  '/portfolio/ai-native-delivery': 'This case follows a design decision from a focused brief into a working prototype and a checked release. I can explain the My Garage example or how Isabel keeps AI-generated work grounded in the existing product.',
  '/portfolio/ask-ollie': 'You’re looking at the story behind our conversation. I can explain how I use portfolio evidence, how follow-ups stay connected, or why my greetings and submitted questions work differently.',
  '/': 'I’m always happy to help someone find their way into Isabel’s work. Tell me what caught your eye, and I’ll find a useful place to start.',
  '/about': 'I’ve had a front-row seat to a lot of Isabel’s design work. What stands out to me is how often she follows a problem beyond the screen. Want to explore how that shapes her approach?',
  '/portfolio': 'If you’re considering Isabel for a design role, I can help you find the work that answers your hiring questions. Explore how she makes product decisions, collaborates with engineering, and uses AI to build working prototypes. Tell me what the role needs to own or the challenge the hiring team is facing, and I’ll connect you with the most relevant examples.',
  '/portfolio/brand': 'I’d linger over the Gin House identity. The building’s architecture gave Isabel a starting point that belonged to the venue itself. There’s a story behind that mark if you’d like to follow it.',
  '/portfolio/design-systems': 'I’d follow one shared decision into the working product. Isabel’s newest case study connects the tokens and React patterns in her recent projects with how she prototypes and reviews changes with AI.',
  '/portfolio/design-systems-in-practice': 'I’d start with the token comparison here. You can see how Isabel kept the portfolio and My Garage distinct while giving each a reusable foundation. Then we can follow a change from a codebase prototype into review.',
  '/portfolio/engineering': 'I can take you from a working interface into the tools behind a design workflow. My Garage lets you try a React prototype; Digi brings illustration browsing into Figma. Where would you like to start?',
  '/portfolio/webmd-search': 'I’d pay attention to the moment someone decides which search result to trust. Isabel studied that with 15 participants, and the findings changed how she organized the experience. Want me to walk you through what she learned?',
  '/portfolio/webmd-classroom': 'I find it useful to look at how a learner picks up where they left off. Isabel worked on that sense of continuity in WebMD Classroom, so navigating a lesson would take less attention away from learning.',
  '/portfolio/webmd-pharma': 'I’d start with the tension in this project: someone may need one medication detail, but the information around it still matters. Isabel used usability testing to understand how people looked for that answer. We can follow how that shaped the design.',
  '/portfolio/webmd-care': 'I’d follow the journey all the way to booking. Finding a doctor and feeling ready to make an appointment are connected decisions, and Isabel worked on how WebMD Care supports that transition. Curious where the difficult choices came in?',
  '/portfolio/homegenius': 'I think the interesting part is what happens after the questions end. Isabel designed this flow to make a buyer’s conversation with an agent more useful. Want to look at how that changed the questions she asked?',
  '/portfolio/associa': 'I’d look at how Isabel kept a familiar resource useful away from the office. The Associa Book needed to work digitally without making existing readers learn their way around from scratch.',
  '/portfolio/tmt': 'I’d start between the therapy visits. That’s where someone needs to return to their exercises and know what comes next. Isabel designed Train My Tongue around that ongoing relationship with a provider.',
  '/portfolio/digi': 'I like a tool that knows when to get out of the way. Isabel built Digi so designers could browse illustrations inside Figma, with the controls kept secondary to the assets. Want to explore those decisions?',
  '/portfolio/atomic': 'I’d look at how the small patterns carry through to a whole page. Isabel built Atomic around that connection, while leaving room for a team to adapt it. We can talk about where consistency helps and where flexibility matters.',
  '/portfolio/gin-house': 'I’d begin with the building. Isabel drew on its architecture and Del Rio’s local history to give Gin House an identity rooted in its own story. Want to see how that became a visual direction?',
  '/portfolio/my-garage': 'I’d try adding a vehicle, then come back to it. My Garage keeps those details in the browser so you can follow the experience beyond a single screen. The data and services are simulated, but the interactions are working code.',
  '/portfolio/portfolio-platform': 'I’m part of this one! Isabel built the portfolio so you can move between projects without losing our conversation. If you’re curious about the code, I can point you toward how navigation and responsive behavior were put together.',
  '/journal': 'I like seeing the questions Isabel keeps thinking about outside a project brief. Her writing touches on research and how people work together. Want help finding something related to what you’re exploring?',
  '/recruiters': 'I can help you get a feel for how Isabel might fit your team. She has more than 10 years in product design and works remotely across the US. Tell me about the role, and I’ll point you toward relevant work.',
  '/contact': 'I’m glad you’re thinking about reaching out. Isabel’s contact options are here, and I can help you find a relevant project to bring into the conversation if you’re exploring a role together.',
  '/guide': 'I can help narrow the choices. WebMD Search is a good starting point for research; My Garage lets you try a working prototype. What would you most like to understand about Isabel’s work?',
  '/ai': 'I’m ready when you are. We can follow a project’s design decisions or talk about how Isabel works with a team. What brought you to her portfolio?',
  '/skills': 'I’d connect a skill to an actual project before judging it by a tool name. Isabel’s examples do that here. Tell me what your team needs, and I’ll help you find the relevant work.',
  '/skills/product-design': 'I’d start with the decision a product needs to support. Isabel approaches that differently in a health search than in a homebuyer journey. We can compare what carries across those domains.',
  '/skills/ux-research': 'I’d follow an observation all the way into a design decision. WebMD Search makes that connection visible: Isabel tested real tasks, then reconsidered the results experience. Want to trace one of those changes?',
  '/skills/ai': 'I’d look beyond generating ideas here. Isabel uses Claude and ChatGPT to prototype in the actual product codebase, so the existing framework informs the design and engineers have a working starting point.',
  '/skills/ai-native-sdlc': 'I’d focus on what changes when design and implementation happen closer together. Isabel prototypes in the product codebase with Claude and ChatGPT, giving the team something concrete to review while the direction is still open.',
  '/skills/design-ops': 'I’d ask what makes design work easier for the next person to pick up. Isabel explores that through shared patterns and how a team works with them. Atomic is a useful example if you want to get specific.',
  '/skills/service-design': 'I’d keep following the task after someone leaves the screen. In Homegenius, the questions lead to a conversation with an agent. That next step matters to how Isabel designs the digital part.',
  '/skills/front-end-development': 'I can take you beyond the screenshots here. My Garage is a working React and TypeScript demonstration, and the source is linked. Want to explore how Isabel carries a design into real interface behavior?',
  '/skills/design-systems': 'I’d look at a design system as something a team has to keep using, not just a library to deliver. Isabel follows how that work has evolved into agent-assisted workflows. We can dig into what still needs human judgment.',
  '/skills/ui-design': 'I’d start with what a person needs to notice first. Isabel’s WebMD and SF Standard examples show how that question affects the interface. Want to connect a visual decision to the task behind it?',
  '/skills/custom-figma-plugins': 'I like that Digi addresses a small interruption in a designer’s day. Bringing illustration browsing into Figma keeps the work in one place. We can explore why Isabel chose that problem to build around.',
  '/skills/product-owner': 'I’d look at the overlap in deciding what a product should do next. Isabel works closely with product owners, and her design experience brings evidence about users into those decisions. Want to explore how those responsibilities connect?',
  '/skills/project-manager': 'I’d look at how a design decision affects the work around it. Isabel’s collaboration with project managers gives her a view into delivery as well as the interface. We can talk through those transferable skills without treating the roles as identical.',
  '/about/product-strategy': 'I’d start before the solution is settled. Isabel’s Homegenius work looks at which questions would make a buyer’s next conversation useful. That gives the product direction something specific to work toward.',
  '/about/ux-research': 'I’d follow what Isabel observed in a real task, then ask what she changed because of it. WebMD Search is a good place to make that connection. Want to take a closer look?',
  '/about/interaction-design': 'I tend to notice the moments between the screens. Isabel’s interaction work follows what someone does next and what they need when something is unclear. We can explore that through Homegenius.',
  '/about/systems-thinking': 'I’d follow one decision into the rest of the experience. A question in a form can affect the conversation that follows it. Isabel’s work across domains gives us a few ways to explore those connections.',
  '/about/collaboration': 'I’d pay attention to when engineers join the conversation. Isabel brings them in while the design is taking shape, so constraints can inform a decision before it becomes a handoff problem.',
  '/about/prototyping-ai': 'I’d try the behavior rather than stop at a mockup. Isabel uses Claude and ChatGPT in the product’s codebase to explore designs with the existing framework in mind. That gives engineering a working starting point, too.',
  '/about/claude': 'I’d look at the prototype as part of the product’s codebase. That’s how Isabel uses Claude: to explore designs with the existing components and framework in mind, while giving engineers something concrete to build on.',
  '/about/chatgpt': 'I’d look at how an idea behaves in the actual codebase. Isabel uses ChatGPT to prototype there, so the product’s frameworks inform the design and the result can give engineers a head start.',
  '/about/figma': 'I’d use the Homegenius prototype and Atomic as two ways into Isabel’s Figma work. One follows a specific journey; the other explores patterns a team can reuse. Which interests you more?',
  '/about/miro': 'I’d start with the shared question a team needs to work through. Isabel uses Miro to make that thinking visible, so people can contribute before a direction feels settled.',
  '/about/github': 'I can help you look inside the work, too. Isabel links public repositories for projects such as My Garage. You can follow how the interface is put together alongside the design decisions.',
  '/about/user-testing': 'I’d pay attention to what someone actually does with a task. Isabel’s WebMD research connects those observations to changes in the design. Want to follow that evidence through the case study?',
  '/about/html-css': 'I’d look at how a layout behaves as its space changes. Isabel’s front-end work goes beyond a static screen, and the linked projects let you inspect that behavior in code.',
  '/about/prototyping': 'I’d try the point where someone makes a choice, then see what happens next. Isabel uses prototypes to work through those transitions before the team commits to a direction.',
  '/about/design-systems': 'I’d try changing the theme in Isabel’s token example first. It makes a shared design decision tangible. Then we can follow that idea into coded components and the context an AI coding agent needs to build with them.',
  '/about/webflow': 'I’d look at what happens when the design has to work as a real website. Isabel’s Webflow workflow connects the visual decisions with responsive behavior and the way content is managed.',
  '/about/javascript': 'I’d start with an interaction you can try. Isabel’s JavaScript work gives a design behavior beyond its first state, so a team can review what happens after a click or a change.',
  '/areas': 'I can help with the practical side, too. Isabel is based in Dallas–Fort Worth and available for remote work across the US. Are you exploring a local team or a distributed one?',
  '/areas/remote': 'I can help you explore fit without geography getting in the way. Isabel is available to work remotely with companies across the US, including teams in Austin, San Francisco, and New York.',
}

export function olliePageStarter(value: string): string | undefined {
  const path = normalizePath(value)
  if (starters[path]) return starters[path]
  const page = publicPages.find(item => item.path === path && !item.restricted)
  if (!page) return undefined
  if (path.startsWith('/areas/remote/')) {
    const state = page.title.replace('Remote product designer for ', '').replace(/ teams$/, '')
    return `I can help you explore a remote fit with your ${state} team. Isabel works from Dallas–Fort Worth and is available across the US. Tell me about the kind of product you’re working on, and I’ll point you toward relevant experience.`
  }
  if (path.startsWith('/areas/')) {
    const city = page.title.replace('Product design and UX research in ', '').replace(/, Texas$/, '')
    return `I can help connect your ${city} team’s needs with Isabel’s work. She’s based in Dallas–Fort Worth and also works remotely. What kind of design problem is your team working through?`
  }
  return undefined
}
