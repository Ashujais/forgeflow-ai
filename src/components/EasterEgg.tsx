import { useEffect, useState } from 'react'
import { Icon } from './Icon'

const secret = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']

export function EasterEgg() {
  const [progress, setProgress] = useState<string[]>([])
  const [show, setShow] = useState(false)

  useEffect(() => {
    let timeout: number | undefined
    const handler = (event: KeyboardEvent) => {
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key
      setProgress((previous) => {
        const next = [...previous, key].slice(-secret.length)
        if (next.join('|') === secret.join('|')) {
          setShow(true)
          window.clearTimeout(timeout)
          timeout = window.setTimeout(() => setShow(false), 4500)
          return []
        }
        return next
      })
    }
    window.addEventListener('keydown', handler)
    return () => {
      window.removeEventListener('keydown', handler)
      window.clearTimeout(timeout)
    }
  }, [])

  if (!show) return null
  return (
    <div role="status" className="fixed bottom-5 left-1/2 z-[70] flex w-[min(92vw,420px)] -translate-x-1/2 items-center gap-3 rounded-2xl border border-white/20 bg-ink px-4 py-3.5 text-sm text-white shadow-float motion-safe:animate-[toast-in_300ms_ease-out]">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-mint text-ink"><Icon name="bolt" className="h-4 w-4" /></span>
      <span><strong className="font-semibold">Build mode unlocked.</strong> Nice. You found the hidden build mode.</span>
      <button onClick={() => setShow(false)} aria-label="Dismiss build mode message" className="ml-auto rounded p-1 text-white/70 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint"><Icon name="close" className="h-4 w-4" /></button>
    </div>
  )
}
