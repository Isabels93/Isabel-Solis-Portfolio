import { Link } from '../lib/router'
import states from '../data/remote-state-index.json'

export default function RemoteStateDirectory() {
  return <section id="remote-states" aria-labelledby="remote-states-heading" className="flex w-full flex-col gap-4">
    <h2 id="remote-states-heading" className="text-[1.625rem] font-semibold md:text-[2rem]">Remote work, by state</h2>
    <p className="max-w-3xl leading-[1.8] text-[#444]">I’m based in Dallas–Fort Worth and available to join teams remotely. Find a starting point for your state, with relevant work from my portfolio.</p>
    <details className="group rounded-panel border border-[#e5e5e5] bg-white">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-panel p-5 font-semibold transition-colors hover:bg-[#f3f5fd] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4a3aff] [&::-webkit-details-marker]:hidden">
        <span>Browse all {states.length} states</span>
        <span aria-hidden="true" className="text-[1.5rem] leading-none text-[#4a3aff] group-open:hidden">+</span>
        <span aria-hidden="true" className="hidden text-[1.5rem] leading-none text-[#4a3aff] group-open:block">−</span>
      </summary>
      <ul className="grid max-h-[24rem] grid-cols-2 gap-x-4 gap-y-1 overflow-y-auto border-t border-[#e5e5e5] p-4 sm:grid-cols-3 lg:grid-cols-6" aria-label="Remote design availability in the contiguous United States">
        {states.map(state => <li key={state.slug} className="min-w-0"><Link to={`/areas/remote/${state.slug}`} className="block rounded-detail px-2 py-3 text-[0.9375rem] leading-snug text-[#444] underline-offset-4 hover:bg-[#f3f5fd] hover:underline focus-visible:outline-2 focus-visible:outline-[#4a3aff]">{state.name}</Link></li>)}
      </ul>
    </details>
  </section>
}
