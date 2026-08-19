import { useState } from 'react'
import { ButtonLink } from '../components/ButtonLink'
import { Icon } from '../components/Icon'
import { Reveal } from '../components/Reveal'

const generatedItems = [
  ['01', 'Define the developer event model', 'Product foundation'],
  ['02', 'Design an ingestion and query layer', 'Data pipeline'],
  ['03', 'Ship the first team dashboard', 'Analytics dashboard'],
]

export function DemoPlanner() {
  const [idea, setIdea] = useState('Build a developer analytics dashboard.')
  const [status, setStatus] = useState<'idle' | 'generating' | 'generated'>('idle')

  const generate = () => {
    if (!idea.trim() || status === 'generating') return
    setStatus('generating')
    window.setTimeout(() => setStatus('generated'), 720)
  }

  return (
    <section id="product" className="scroll-mt-24 border-y border-line bg-white py-20 sm:py-28">
      <div className="page-shell grid items-start gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow">PLAN, THEN BUILD</p>
          <h2 className="section-heading mt-4">A better first draft for the work ahead.</h2>
          <p className="section-copy mt-5">Use a product idea as the starting point. ForgeFlow turns it into a structured preview of the decisions and work a team needs to align on.</p>
          <div className="mt-7 rounded-2xl border border-[#d9d7ff] bg-[#f8f7ff] p-4">
            <div className="flex gap-3"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-violet text-white"><Icon name="spark" className="h-4 w-4" /></span><p className="text-xs leading-relaxed text-[#565c6a]"><strong className="font-semibold text-ink">A frontend demonstration.</strong> This preview is simulated in the browser; it does not send your idea to an AI model.</p></div>
          </div>
          <ButtonLink href="#features" className="mt-7 !bg-transparent !px-0 !py-0 !text-ink hover:!bg-transparent hover:!text-violet" icon>Explore the workspace</ButtonLink>
        </Reveal>
        <Reveal delay={110}>
          <div className="overflow-hidden rounded-3xl border border-[#dfe2e8] bg-[#fcfcfd] shadow-soft">
            <div className="flex items-center justify-between border-b border-line bg-white px-4 py-3 sm:px-5"><div className="flex items-center gap-2"><span className="grid h-7 w-7 place-items-center rounded-lg bg-ink text-mint"><Icon name="spark" className="h-3.5 w-3.5" /></span><span className="text-xs font-bold tracking-[-0.02em] text-ink">AI Planner</span></div><span className="rounded-full bg-[#f0efff] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.11em] text-[#554bdf]">Demo preview</span></div>
            <div className="p-4 sm:p-5">
              <label htmlFor="idea" className="text-[11px] font-semibold text-ink">Describe what you want to build</label>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                <input id="idea" value={idea} onChange={(event) => { setIdea(event.target.value); if (status === 'generated') setStatus('idle') }} onKeyDown={(event) => { if (event.key === 'Enter') generate() }} className="min-w-0 flex-1 rounded-xl border border-[#d9dde6] bg-white px-3.5 py-3 text-sm text-ink outline-none transition placeholder:text-[#9ba0ac] focus:border-violet focus:ring-4 focus:ring-violet/10" placeholder="e.g. Build a developer analytics dashboard" />
                <button type="button" disabled={!idea.trim() || status === 'generating'} onClick={generate} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-violet px-4 py-3 text-sm font-bold text-white shadow-[0_8px_20px_rgba(99,91,255,0.22)] transition hover:-translate-y-0.5 hover:bg-[#5148e8] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2">{status === 'generating' ? 'Drafting…' : 'Generate plan'}<Icon name={status === 'generating' ? 'spark' : 'arrow'} className={`h-4 w-4 ${status === 'generating' ? 'motion-safe:animate-pulse' : ''}`} /></button>
              </div>
              <div aria-live="polite" className="mt-4 min-h-[212px] rounded-2xl border border-line bg-white p-3.5 sm:p-4">
                {status === 'idle' && <div className="flex h-[178px] flex-col items-center justify-center text-center"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#f3f2ff] text-violet"><Icon name="spark" className="h-4 w-4" /></span><p className="mt-3 text-xs font-semibold text-ink">Ready to preview a product plan</p><p className="mt-1 max-w-[250px] text-[11px] leading-relaxed text-muted">Use the example above, or describe a different product idea.</p></div>}
                {status === 'generating' && <div className="flex h-[178px] flex-col items-center justify-center text-center"><span className="relative grid h-10 w-10 place-items-center rounded-xl bg-[#f3f2ff] text-violet"><span className="absolute inset-0 rounded-xl border-2 border-violet/20 border-t-violet motion-safe:animate-spin" /><Icon name="spark" className="h-4 w-4" /></span><p className="mt-3 text-xs font-semibold text-ink">Organizing the brief</p><p className="mt-1 text-[11px] text-muted">Creating a simulated plan preview…</p></div>}
                {status === 'generated' && <div className="motion-safe:animate-[result-in_280ms_ease-out]"><div className="flex items-center justify-between border-b border-line pb-3"><div><p className="text-[10px] font-bold uppercase tracking-[0.13em] text-violet">Preview generated plan</p><p className="mt-1 text-xs font-bold text-ink">Developer analytics dashboard</p></div><span className="flex items-center gap-1 rounded-full bg-[#e9faf2] px-2 py-1 text-[9px] font-bold text-[#168159]"><Icon name="check" className="h-3 w-3" />Draft ready</span></div><div className="mt-3 divide-y divide-line">{generatedItems.map(([number, title, area]) => <div key={number} className="flex items-center gap-3 py-2.5"><span className="text-[10px] font-bold text-violet">{number}</span><span className="min-w-0 flex-1 truncate text-[11px] font-semibold text-ink">{title}</span><span className="shrink-0 text-[9px] text-muted">{area}</span></div>)}</div></div>}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
