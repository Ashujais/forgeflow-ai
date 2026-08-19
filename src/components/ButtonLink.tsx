import type { ReactNode } from 'react'
import { Icon } from './Icon'

interface ButtonLinkProps {
  href: string
  children: ReactNode
  icon?: boolean
  className?: string
  onClick?: () => void
}

export function ButtonLink({ href, children, icon = false, className = '', onClick }: ButtonLinkProps) {
  return (
    <a href={href} onClick={onClick} className={`button-primary group ${className}`}>
      <span>{children}</span>
      {icon && <Icon name="arrow" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />}
    </a>
  )
}
