import { Link } from '../lib/router'

type DomainTransferContent = {
  project: string
  premise: string
  evidence: { id: string; label: string; href?: string }
  applications: { domain: string; text: string }[]
  perspective: { title: string; text: string; adaptation: string }
}

/** Each page imports its own examples so unrelated case copy stays deferred. */
export default function CaseDomainTransfer({ content }: { content: DomainTransferContent }) {
  return (
    <section
      id="across-domains"
      data-case-section=""
      data-domain-transfer={content.project}
      tabIndex={-1}
      aria-labelledby="across-domains-heading"
      className="case-study-section flex w-full min-w-0 flex-col gap-8 border-t border-[#c4c4c4] md:gap-10"
    >
      <div className="flex w-full min-w-0 flex-col items-start gap-4">
        <h2 id="across-domains-heading" className="site-display-title w-full text-balance font-['Hanken_Grotesk:SemiBold'] leading-[1.25] font-semibold text-[#16150f]">
          How this work applies <span className="whitespace-nowrap">across domains</span>
        </h2>
        <p className="w-full text-pretty font-['Hanken_Grotesk:Regular'] text-[1.0625rem] leading-[1.65] text-[#444]">{content.premise}</p>
        {content.evidence.href
          ? <a href={content.evidence.href} target="_blank" rel="noreferrer" className="font-['Hanken_Grotesk:Medium'] text-[1rem] leading-relaxed font-medium text-[#4a3aff] underline underline-offset-4 hover:decoration-2">{content.evidence.label} ↗</a>
          : <Link to={`/portfolio/${content.project}#${content.evidence.id}`} className="font-['Hanken_Grotesk:Medium'] text-[1rem] leading-relaxed font-medium text-[#4a3aff] underline underline-offset-4 hover:decoration-2">{content.evidence.label}</Link>}
      </div>

      <div className="w-full min-w-0">
        <p className="mb-4 font-['Montserrat:Regular'] text-[0.75rem] leading-relaxed tracking-[0.08em] text-[#555] uppercase">Possible applications</p>
        {content.applications.map(application => (
          <div key={application.domain} className="grid w-full min-w-0 grid-cols-1 gap-2 border-t border-[#e5e5e5] py-5 sm:grid-cols-[minmax(0,0.24fr)_minmax(0,1fr)] sm:gap-6 md:py-6">
            <h3 className="min-w-0 font-['Hanken_Grotesk:SemiBold'] text-[1.125rem] leading-[1.6] font-semibold text-[#16150f]">{application.domain}</h3>
            <p className="min-w-0 text-pretty font-['Hanken_Grotesk:Regular'] text-[1rem] leading-[1.65] text-[#444]">{application.text}</p>
          </div>
        ))}
      </div>

      <div className="flex w-full min-w-0 flex-col gap-3 rounded-panel border border-[#e5e5e5] bg-white p-5 md:p-8">
        <h3 className="text-pretty font-['Hanken_Grotesk:SemiBold'] text-[1.25rem] leading-[1.4] font-semibold text-[#16150f]">{content.perspective.title}</h3>
        <p className="text-pretty font-['Hanken_Grotesk:Regular'] text-[1rem] leading-[1.65] text-[#444]">{content.perspective.text}</p>
        <p className="text-pretty font-['Hanken_Grotesk:Regular'] text-[1rem] leading-[1.65] text-[#444]">{content.perspective.adaptation}</p>
      </div>
    </section>
  )
}
