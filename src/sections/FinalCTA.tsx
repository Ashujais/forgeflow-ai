import { ButtonLink } from '../components/ButtonLink'
import { Icon } from '../components/Icon'
import { Reveal } from '../components/Reveal'

export function FinalCTA() {
  return (
    <section id="pricing" className="scroll-mt-24 pb-20 sm:pb-28">
      <div className="page-shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-4xl bg-ink px-6 py-14 text-center text-white sm:px-12 sm:py-20">
            <div className="absolute left-[10%] top-[-70px] h-44 w-44 rounded-full bg-violet/30 blur-3xl" />
            <div className="absolute bottom-[-100px] right-[10%] h-52 w-52 rounded-full bg-mint/20 blur-3xl" />
            <div className="relative mx-auto max-w-[680px]"><span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[10px] font-bold tracking-[0.13em] text-mint"><Icon name="bolt" className="h-3.5 w-3.5" />BEGIN WITH A CLEARER PLAN</span><h2 className="mt-5 text-[clamp(2.25rem,5vw,4.3rem)] font-bold leading-[0.98] tracking-[-0.06em]">Your next product starts here.</h2><p className="mx-auto mt-5 max-w-[520px] text-[15px] leading-relaxed text-white/65 sm:text-[17px]">Bring the idea. ForgeFlow helps shape the path from first thought to first release.</p><ButtonLink href="#product" icon className="mt-8 !bg-mint !text-ink hover:!bg-[#d5f9e8]">Start building</ButtonLink><p className="mt-5 text-[11px] text-white/45">A product concept built to make planning feel like progress.</p></div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
