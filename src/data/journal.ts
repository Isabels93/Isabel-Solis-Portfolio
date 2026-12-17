import { portfolioVideos } from './portfolioVideos'
export type JournalPost = {
  title: string
  tags: string[]
  image: string
  video?: string
  url: string
  date: string
  read: string
  excerpt?: string
}

export const journalPosts: JournalPost[] = [
  {
    title: 'Enhancing Design Thinking Workshops with ChatGPT: A New Era of Collaborative Problem-Solving',
    tags: ['AI', 'UX Research'],
    image: './assets/journal/brain.jpg',
    video: './assets/journal/chatgpt.mp4',
    url: 'https://medium.com/design-bootcamp/enhancing-design-thinking-workshops-with-chatgpt-a-new-era-of-collaborative-problem-solving-93ab8bc834cc',
    date: 'Sep 9, 2024',
    read: '4 min read',
  },
  {
    title: 'Teresa Torres’ Continuous Discovery Habits',
    tags: ['UX', 'Research'],
    image: './assets/journal-discovery.webp',
    url: 'https://medium.com/design-bootcamp/using-teresa-torres-continuous-discovery-habits-in-my-ux-and-ui-design-process-9b19a5db0843',
    date: 'Jan 2025',
    read: '3 min read',
  },
  {
    title: 'Persuasive Technology: The Good, The Bad, and The Ugly',
    tags: ['Psychology', 'UX'],
    image: './assets/journal-persuasive.webp',
    video: './assets/journal/persuasive-technology.mp4',
    url: 'https://medium.com/@isolis/persuasive-technology-the-good-the-bad-and-the-ugly-5402bb47c8f8',
    date: 'Jan 2025',
    read: '4 min read',
  },
  {
    title: 'Lessons from The Culture Map by Erin Meyer',
    tags: ['UX', 'Research'],
    image: './assets/journal-culture.webp',
    url: 'https://medium.com/@isolis/bridging-global-divides-lessons-from-the-culture-map-by-erin-meyer-89eecab8ece7',
    date: 'Jan 2025',
    read: '3 min read',
  },
  {
    title: "How to Conduct a Virtual Workshop Crazy 8's Exercise",
    tags: ['UX', 'Research'],
    image: portfolioVideos.crazy8sLaptop.poster,
    video: portfolioVideos.crazy8sLaptop.src,
    url: 'https://medium.com/design-bootcamp/how-to-conduct-a-virtual-crazy-8s-exercise-for-rapid-ideation-67d26c33efb0',
    date: 'Sep 22, 2024',
    read: '3 min read',
  },
]
