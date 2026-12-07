/** Shared artwork used by the Experience cards and portfolio listings. */
export const companyLogos = {
  goodSam: { src: './assets/optimized/logos/good-sam.webp', alt: 'Good Sam logo' },
  homegenius: { src: './assets/optimized/logos/homegenius.webp', alt: 'Homegenius logo' },
  webmd: { src: './assets/optimized/logos/webmd.webp', alt: 'WebMD logo' },
  associa: { src: './assets/optimized/logos/associa.webp', alt: 'Associa logo' },
} as const

export type CompanyLogoKey = keyof typeof companyLogos
