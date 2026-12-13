import { companyLogos } from './companyLogos'

type Job = { company: string; role: string; badges: string[]; blurb: string; domain: string; url: string; logo: string; contextPath: string; contain?: boolean }

export const professionalExperience: Job[] = [
  {
    company: 'Good Sam',
    badges: ['Automotive', 'B2C'],
    role: 'Sr. Product Designer',
    blurb: "I work with product teams to turn complicated requirements into an experience a customer can follow. Getting engineers involved early helps us work through the difficult decisions while the direction is still open.",
    domain: 'Goodsam.com',
    url: 'https://www.goodsam.com',
    logo: companyLogos.goodSam.src,
    contextPath: '/about',
  },
  {
    company: 'Homegenius',
    badges: ['Real Estate', 'B2C', 'B2B'],
    role: 'Sr. Product Designer',
    blurb: "I designed real estate experiences that help people work through consequential property decisions. The work connected UX strategy to the details of the product.",
    domain: 'Homegenius.com',
    url: 'https://www.homegenius.com',
    logo: companyLogos.homegenius.src,
    contextPath: '/portfolio/homegenius',
  },
  {
    company: 'WebMD',
    badges: ['Healthcare', 'B2C', 'SaaS'],
    role: 'Lead Product Designer',
    blurb: 'Led research and product design for search and health education tools, making it easier for people to find and understand reliable health information.',
    domain: 'Webmd.com',
    url: 'https://www.webmd.com',
    logo: companyLogos.webmd.src,
    contextPath: '/portfolio/webmd-search',
  },
  {
    company: 'Associa',
    badges: ['Real Estate', 'HOA', 'B2B', 'B2C'],
    role: 'Product Design Leader',
    blurb: "I led the research that shaped our product direction and stayed involved as the designs developed. Mentoring designers was also part of the role, with an emphasis on helping people explain and question their decisions.",
    domain: 'associaonline.com',
    url: 'https://www.associaonline.com',
    logo: companyLogos.associa.src,
    contextPath: '/portfolio/associa',
    contain: true,
  },
]
