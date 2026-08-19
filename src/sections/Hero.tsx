import { ButtonLink } from '../components/ButtonLink'
import { DashboardPreview } from '../components/DashboardPreview'
import { Icon } from '../components/Icon'

export function Hero() {
  return (
    <section id="top" className="hero-grid relative overflow-hidden pb-12 pt-32 sm:pb-16 sm:pt-36 lg:pb-20 lg:pt-40">
      <div className="page-shell grid items-center gap-12 lg:grid-cols-[minmax(0,0.84fr)_minmax(0,1.16fr)] lg:gap-10">
        <div className="relative z-10 max-w-[610px]">
          <div className="intro intro-delay-1 inline-flex items-center gap-2 rounded-full border border-[#dedcff] bg-[#f7f6ff] px-3 py-1.5 text-[10px] font-bold tracking-[0.14em] text-[#5148d8]">
            <span className="h-1.5 w-1.5 rounded-full bg-violet" />AI PRODUCT WORKSPACE
          </div>
          <h1 className="intro intro-delay-2 mt-5 max-w-[620px] text-[clamp(2.8rem,5.2vw,5rem)] font-bold leading-[0.98] tracking-[-0.064em] text-ink">Turn product ideas into <span className="relative whitespace-nowrap text-violet">shipped software<span className="absolute -bottom-1 left-0 h-1.5 w-full rounded-full bg-mint" /></span>.</h1>
          <p className="intro intro-delay-3 mt-6 max-w-[545px] text-[16px] leading-[1.65] tracking-[-0.015em] text-muted sm:text-[17px]">ForgeFlow AI turns rough ideas into structured plans, technical tasks, and execution-ready workflows — so you can spend less time organizing work and more time building it.</p>
          <div className="intro intro-delay-4 mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
            <ButtonLink href="#product" icon>Start building</ButtonLink>
            <a href="#workflow" className="group inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition hover:text-violet focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-4">See how it works <span className="text-violet transition-transform group-hover:translate-y-0.5">↓</span></a>
          </div>
          <p className="intro intro-delay-4 mt-6 flex items-center gap-2 text-[11px] font-medium text-muted"><Icon name="check" className="h-3.5 w-3.5 text-[#1b9d69]" />A focused workspace, previewed in this interactive concept.</p>
        </div>
        <div className="intro intro-delay-3 relative min-w-0 lg:pl-2">
          <div className="absolute -left-10 top-10 -z-10 h-48 w-48 rounded-full bg-mint/70 blur-3xl" />
          <div className="absolute -right-12 bottom-0 -z-10 h-56 w-56 rounded-full bg-violet/15 blur-3xl" />
          <DashboardPreview />
          <div className="mt-3 flex items-center justify-between px-1 text-[10px] text-muted"><span>One connected product workspace.</span><span className="font-semibold text-ink">Concept preview</span></div>
        </div>
      </div>
    </section>
  )
}
