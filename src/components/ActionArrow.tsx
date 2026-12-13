/** Consistent arrows: right for this experience, diagonal for external destinations. */
export default function ActionArrow({ external = false }: { external?: boolean }) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="site-action-arrow">
    <path d={external ? 'M7 17 17 7M7 7h10v10' : 'M5 12h14m-6-6 6 6-6 6'} />
  </svg>
}
