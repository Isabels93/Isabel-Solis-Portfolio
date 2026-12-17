/** Prepared 1080p exports; source names and hashes are recorded in docs/portfolio-video-refresh.json. */
export type PortfolioVideo = { src: string; poster: string }

export const portfolioVideos = {
  ollieTablet: { src: './assets/portfolio-videos/ask-ollie-tablet.mp4', poster: './assets/portfolio-videos/ollie-tablet-a2170dfa8547.webp' },
  associaBookLaptop: { src: './assets/portfolio-videos/associa-book-laptop-coral.mp4', poster: './assets/portfolio-videos/associa-book-laptop-6b52dd5b9f92.webp' },
  atomicLaptop: { src: './assets/portfolio-videos/atomic-macbook-pro.mp4', poster: './assets/portfolio-videos/atomic-laptop-474ec4678b54.webp' },
  crazy8sLaptop: { src: './assets/portfolio-videos/crazy8s-laptop-8c18d24cfa8c.mp4', poster: './assets/portfolio-videos/crazy8s-laptop-cc1b14be6934.webp' },
  designSystemsLaptop: { src: './assets/video/design-systems.mp4', poster: './assets/portfolio-videos/design-systems-laptop-65564bf06ab2.webp' },
  digiLaptop: { src: './assets/portfolio-videos/digi-macbook-pro.mp4', poster: './assets/portfolio-videos/digi-laptop-a62c21179a80.webp' },
  garageLaptop: { src: './assets/portfolio-videos/my-garage-laptop-apricot.mp4', poster: './assets/portfolio-videos/garage-laptop-3dad4a60cc74.webp' },
  homegeniusDesktopPink: { src: './assets/portfolio-videos/homegenius-desktop-pink-fecedefac2fb.mp4', poster: './assets/portfolio-videos/homegenius-desktop-pink-aa5d373736ef.webp' },
  homegeniusDesktopCoral: { src: './assets/portfolio-videos/homegenius-desktop-coral-b82a3b13cd39.mp4', poster: './assets/portfolio-videos/homegenius-desktop-coral-21e6848d46fb.webp' },
  homegeniusLaptop: { src: './assets/portfolio-videos/homegenius-laptop-purple.mp4', poster: './assets/portfolio-videos/homegenius-laptop-c69b0b73cb17.webp' },
  sfSinglePhone: { src: './assets/portfolio-videos/sf-single-phone-hero.mp4', poster: './assets/portfolio-videos/sf-single-phone-12d5159259d3.webp' },
  sfThreePhone: { src: './assets/portfolio-videos/sf-three-phone-0458cd6d9a62.mp4', poster: './assets/portfolio-videos/sf-three-phone-3a03ce177a13.webp' },
  webmdCareAd: { src: './assets/portfolio-videos/webmd-care-ad-4d440f14e1d8.mp4', poster: './assets/portfolio-videos/webmd-care-ad-ebd01769e43a.webp' },
  webmdCarePhone: { src: './assets/portfolio-videos/webmd-care-mobile-peach.mp4', poster: './assets/portfolio-videos/webmd-care-phone-06825d38db26.webp' },
  classroomDesktop: { src: './assets/portfolio-videos/classroom-desktop-71302b789f13.mp4', poster: './assets/portfolio-videos/classroom-desktop-cad7710033a3.webp' },
  classroomMedicareLaptop: { src: './assets/portfolio-videos/classroom-medicare-laptop-1255ec5d3f08.mp4', poster: './assets/portfolio-videos/classroom-medicare-laptop-9a3b75d020b3.webp' },
  classroomTreatmentLaptop: { src: './assets/portfolio-videos/webmd-classroom-treatment-pink.mp4', poster: './assets/portfolio-videos/classroom-treatment-laptop-076808861e58.webp' },
  drugDesktop: { src: './assets/portfolio-videos/webmd-pharma-laptop-pink.mp4', poster: './assets/portfolio-videos/drug-desktop-f8ef9f08ce7e.webp' },
  drugMobileBrowser: { src: './assets/portfolio-videos/webmd-drugs-mobile-browser-sky.mp4', poster: './assets/portfolio-videos/drug-mobile-browser-231e0c032562.webp' },
  drugOriginalPhoneCoral: { src: './assets/portfolio-videos/webmd-drugs-original-phone-coral.mp4', poster: './assets/portfolio-videos/drug-mobile-browser-231e0c032562.webp' },
  drugPhone: { src: './assets/portfolio-videos/drug-phone-c237ab47a629.mp4', poster: './assets/portfolio-videos/drug-phone-2fa553693c17.webp' },
  classroomAlternateDesktop: { src: './assets/video/classroom.mp4', poster: './assets/optimized/hero/classroom.webp' }, // Existing media retained for this release.
  drugMonographLaptop: { src: './assets/portfolio-videos/webmd-drugs-desktop-monitor-purple.mp4', poster: './assets/optimized/slots/10194.webp' },
  searchDesktopBlue: { src: './assets/portfolio-videos/webmd-search-desktop-blue.mp4', poster: './assets/thumbs/webmd-search.jpg' },
  searchDesktopApricot: { src: './assets/video/webmd-search.mp4', poster: './assets/optimized/hero/search.webp' }, // Existing media retained for this release.
} satisfies Record<string, PortfolioVideo>
