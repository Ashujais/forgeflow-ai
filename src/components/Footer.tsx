import { Logo } from './Logo'

const links = [
  { label: 'Product', href: '#product' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
]

export function Footer() {
  return (
    <footer className="border-t border-line bg-white py-10 sm:py-12">
      <div className="page-shell">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-start">
          <div className="max-w-[270px]"><Logo /><p className="mt-4 text-sm leading-relaxed text-muted">A concept workspace for turning product ideas into focused, execution-ready work.</p></div>
          <div className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:grid-cols-1 sm:gap-y-1.5 sm:text-right">{links.map((link) => <a key={link.href} href={link.href} className="rounded text-muted transition hover:text-violet focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet">{link.label}</a>)}</div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-5 text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between"><p>© 2026 ForgeFlow AI. Fictional product concept.</p><div className="flex gap-4"><a href="#top" className="transition hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet">Documentation <span className="text-[#9ea4b1]">(placeholder)</span></a><a href="#top" className="transition hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet">GitHub <span className="text-[#9ea4b1]">(placeholder)</span></a></div></div>
      </div>
    </footer>
  )
}
