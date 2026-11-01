'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const sectorTabs = [
  { href: '/t20', label: 'T20' },
  { href: '/tech', label: 'Tech' },
  { href: '/energy', label: 'Energy' },
  { href: '/crypto', label: 'Crypto' },
]

const companyTabs = [
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

function Tab({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <li>
      <Link
        href={href}
        aria-current={active ? 'page' : undefined}
        className={cn(
          'block whitespace-nowrap rounded-sm px-3 py-2 text-sm font-medium transition-colors hover:bg-electric hover:text-white focus-visible:bg-electric focus-visible:text-white focus-visible:outline-none',
          active ? 'bg-electric text-white' : 'text-muted-foreground',
        )}
      >
        {label}
      </Link>
    </li>
  )
}

export function SectorTabs() {
  const pathname = usePathname()

  return (
    <ul className="flex items-center gap-1">
      {sectorTabs.map((tab) => (
        <Tab key={tab.href} {...tab} active={pathname === tab.href} />
      ))}
      <li aria-hidden="true" className="mx-2 h-4 w-px bg-border" />
      {companyTabs.map((tab) => (
        <Tab key={tab.href} {...tab} active={pathname === tab.href} />
      ))}
    </ul>
  )
}
