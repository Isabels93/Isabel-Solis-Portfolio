export type JournalPost = {
  title: string
  tags: string[]
  image: string
  date: string
  read: string
  excerpt?: string
}

export const journalPosts: JournalPost[] = [
  {
    title: 'Enhancing Design Thinking Workshops with ChatGPT: A New Era of Collaborative Problem-Solving',
    tags: ['AI', 'UX Research'],
    image: '/assets/journal/brain.jpg',
    date: 'Sep 9, 2024',
    read: '4 min read',
  },
  {
    title: 'Teresa Torres’ Continuous Discovery Habits',
    tags: ['UX', 'Research'],
    image: '/assets/18307.png',
    date: 'Jan 2025',
    read: '3 min read',
  },
  {
    title: 'Persuasive Technology: The Good, The Bad, and The Ugly',
    tags: ['Psychology', 'UX'],
    image: '/assets/dae52.png',
    date: 'Jan 2025',
    read: '4 min read',
  },
  {
    title: 'Lessons from The Culture Map by Erin Meyer',
    tags: ['UX', 'Research'],
    image: '/assets/347dc.png',
    date: 'Jan 2025',
    read: '3 min read',
  },
  {
    title: "How to Conduct a Virtual Workshop Crazy 8's Exercise",
    tags: ['UX', 'Research'],
    image: '/assets/journal/workshop.jpg',
    date: 'Sep 22, 2024',
    read: '3 min read',
  },
]
