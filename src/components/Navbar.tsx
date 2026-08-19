import { useEffect, useState } from 'react'
import { navItems } from '../data/content'
import { ButtonLink } from './ButtonLink'
import { Icon } from './Icon'
import { Logo } from './Logo'

export function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const closeMenu = () => setOpen(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div className="mx-auto flex h-14 max-w-[1180px] items-center justify-between rounded-2xl border border-line/80 bg-white/85 px-3.5 shadow-[0_8px_30px_rgba(17,19,26,0.05)] backdrop-blur-xl sm:px-4">
        <Logo />
        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-canvas hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="hidden md:block"><ButtonLink href="#product" className="!px-4 !py-2.5 !text-sm">Get started</ButtonLink></div>
        <button
          type="button"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
          className="grid h-9 w-9 place-items-center rounded-lg text-ink transition hover:bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet md:hidden"
        >
          <Icon name={open ? 'close' : 'menu'} className="h-5 w-5" />
        </button>
      </div>
      {open && (
        <div id="mobile-navigation" className="mx-auto mt-2 max-w-[1180px] overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-float motion-safe:animate-[menu-in_180ms_ease-out] md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu} className="rounded-xl px-4 py-3 text-sm font-semibold text-ink transition hover:bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet">
                {item.label}
              </a>
            ))}
          </nav>
          <ButtonLink href="#product" onClick={closeMenu} className="mt-2 w-full justify-center">Get started</ButtonLink>
        </div>
      )}
    </header>
  )
}
