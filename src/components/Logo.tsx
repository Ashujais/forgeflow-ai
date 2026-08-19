export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#top" className={`group inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 ${light ? 'text-white' : 'text-ink'}`} aria-label="ForgeFlow AI home">
      <span className="relative grid h-8 w-8 place-items-center overflow-hidden rounded-[10px] bg-ink shadow-sm">
        <span className="absolute h-5 w-1 -rotate-45 rounded-full bg-mint" />
        <span className="absolute h-3 w-3 translate-x-1.5 translate-y-1.5 rounded-sm bg-violet" />
      </span>
      <span className="text-[15px] font-bold tracking-[-0.035em]">ForgeFlow <span className={light ? 'text-mint' : 'text-violet'}>AI</span></span>
    </a>
  )
}
