import { Icon } from '../components/Icon'
import { Reveal } from '../components/Reveal'

const scattered = ['Ideas', 'Notes', 'Docs', 'Tickets', 'Lost context']
const connected = ['Idea', 'AI plan', 'Tasks', 'Execution']

export function ProblemSolutionSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="page-shell grid items-center gap-12 lg:grid-cols-[0.86fr_1.14fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow">CONTEXT IS THE WORK</p>
          <h2 className="section-heading mt-4">Less project overhead. More building.</h2>
          <p className="section-copy mt-5">Product ideas lose shape when they move between notes, documents, tickets, meetings, and scattered AI chats. ForgeFlow brings that context back into one working system.</p>
          <div className="mt-7 flex items-start gap-3 border-l-2 border-mint pl-4"><Icon name="bolt" className="mt-0.5 h-4 w-4 shrink-0 text-violet" /><p className="text-sm leading-relaxed text-muted">Keep the reasoning beside the work, so every next step still has a clear why.</p></div>
        </Reveal>
        <Reveal delay={100}>
          <div className="rounded-3xl border border-line bg-white p-4 shadow-soft sm:p-6">
            <div className="rounded-2xl border border-[#f0dfdf] bg-[#fffbfb] p-4 sm:p-5">
              <div className="flex items-center justify-between"><span className="text-[10px] font-bold tracking-[0.12em] text-[#ad6262]">WITHOUT FORGEFLOW</span><span className="rounded-full bg-[#ffeded] px-2 py-1 text-[9px] font-bold text-[#aa5f5f]">Fragmented</span></div>
              <div className="mt-4 flex flex-wrap items-center gap-1.5 sm:gap-2">
                {scattered.map((label, index) => <div key={label} className="flex items-center gap-1.5"><span className={`rounded-lg border px-2.5 py-2 text-[10px] font-semibold ${index === scattered.length - 1 ? 'border-[#f0cfcf] bg-[#fff1f1] text-[#a45454]' : 'border-[#ecdede] bg-white text-[#70666b]'}`}>{label}</span>{index < scattered.length - 1 && <span className="text-[#d5afb0]">→</span>}</div>)}
              </div>
            </div>
            <div className="mx-auto grid h-9 w-9 place-items-center rounded-full border border-line bg-white text-violet shadow-sm"><Icon name="arrow" className="h-4 w-4 rotate-90" /></div>
            <div className="rounded-2xl border border-[#d7eee3] bg-[#f7fffb] p-4 sm:p-5">
              <div className="flex items-center justify-between"><span className="text-[10px] font-bold tracking-[0.12em] text-[#168059]">WITH FORGEFLOW</span><span className="rounded-full bg-mint px-2 py-1 text-[9px] font-bold text-[#147651]">Connected</span></div>
              <div className="mt-4 flex flex-wrap items-center gap-1.5 sm:gap-2">
                {connected.map((label, index) => <div key={label} className="flex items-center gap-1.5"><span className={`rounded-lg border px-2.5 py-2 text-[10px] font-bold ${index === 1 ? 'border-violet/20 bg-[#f0efff] text-violet' : 'border-[#cce8da] bg-white text-[#2e5949]'}`}>{label}</span>{index < connected.length - 1 && <span className="text-[#70b99b]">→</span>}</div>)}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
