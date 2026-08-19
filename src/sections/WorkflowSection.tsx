import { Icon } from '../components/Icon'
import { Reveal } from '../components/Reveal'
import { workflowSteps } from '../data/content'

export function WorkflowSection() {
  return (
    <section id="workflow" className="scroll-mt-24 overflow-hidden bg-ink py-20 text-white sm:py-28">
      <div className="page-shell relative">
        <div className="absolute -right-36 -top-40 h-80 w-80 rounded-full bg-violet/20 blur-3xl" />
        <Reveal className="relative max-w-[620px]">
          <p className="text-[11px] font-bold tracking-[0.15em] text-mint">A MORE DELIBERATE FLOW</p>
          <h2 className="mt-4 text-[clamp(2rem,3.8vw,3.3rem)] font-bold leading-[1.02] tracking-[-0.055em]">From spark to shipping, without dropping the thread.</h2>
        </Reveal>
        <div className="relative mt-12 grid gap-6 md:grid-cols-4 md:gap-0">
          <div className="absolute left-[19px] top-4 h-[calc(100%-32px)] w-px bg-white/15 md:left-8 md:top-8 md:h-px md:w-[calc(100%-64px)]" />
          {workflowSteps.map((step, index) => (
            <Reveal key={step.number} delay={index * 95} className="relative flex gap-5 md:block md:pr-6">
              <div className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 bg-ink text-xs font-bold text-mint md:h-16 md:w-16 md:text-sm">{step.number}</div>
              <div className="pt-1.5 md:pt-5"><h3 className="text-lg font-bold tracking-[-0.03em]">{step.title}</h3><p className="mt-2 max-w-[205px] text-sm leading-relaxed text-white/60">{step.description}</p>{index < workflowSteps.length - 1 && <Icon name="arrow" className="mt-5 hidden h-4 w-4 text-mint/70 md:block" />}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
