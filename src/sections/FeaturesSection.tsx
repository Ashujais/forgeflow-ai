import { Icon } from '../components/Icon'
import { Reveal } from '../components/Reveal'
import { features } from '../data/content'

export function FeaturesSection() {
  return (
    <section id="features" className="scroll-mt-24 py-20 sm:py-28">
      <div className="page-shell">
        <Reveal className="max-w-[640px]">
          <p className="eyebrow">BUILT FOR THE IN-BETWEEN</p>
          <h2 className="section-heading mt-4">Everything between idea and execution.</h2>
          <p className="section-copy mt-5">The product work is not just a list of tickets. Keep the brief, the decisions, and the next actions in one deliberate flow.</p>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 75}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-line bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#d1cef9] hover:shadow-soft">
                <div className={`absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${feature.accent} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />
                <div className="relative"><span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-canvas text-ink transition-colors duration-300 group-hover:border-violet/20 group-hover:bg-[#f2f1ff] group-hover:text-violet"><Icon name={feature.icon} className="h-[18px] w-[18px]" /></span><h3 className="mt-7 text-[15px] font-bold tracking-[-0.03em] text-ink">{feature.title}</h3><p className="mt-2 text-[13px] leading-relaxed text-muted">{feature.description}</p><span className="mt-6 inline-flex items-center gap-1 text-[11px] font-bold text-[#777d8b] transition-colors group-hover:text-violet">Designed to connect <Icon name="arrow" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" /></span></div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
