import type { ReactNode } from 'react'
import Breadcrumbs from './Breadcrumbs'

export default function CaseHeroFrame({ children }: { children: ReactNode }) {
  return <div className="hero-frame relative flex flex-col gap-4">
    <Breadcrumbs />
    <div className="case-hero-layout">{children}</div>
  </div>
}
