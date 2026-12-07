/** Shared artwork used by the Experience cards and portfolio listings. */
export const companyLogos = {
  goodSam: { src: './assets/c2957.png', alt: 'Good Sam logo' },
  homegenius: { src: './assets/c767a.png', alt: 'Homegenius logo' },
  webmd: { src: './assets/35773.png', alt: 'WebMD logo' },
  associa: { src: './assets/1b1f1.png', alt: 'Associa logo' },
} as const

export type CompanyLogoKey = keyof typeof companyLogos
