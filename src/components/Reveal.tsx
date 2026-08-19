import { useEffect, useRef, useState, type ReactNode } from 'react'

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const [isVisible, setIsVisible] = useState(false)
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = elementRef.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
        observer.unobserve(node)
      }
    }, { threshold: 0.16 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return <div ref={elementRef} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${isVisible ? 'reveal--visible' : ''} ${className}`}>{children}</div>
}
