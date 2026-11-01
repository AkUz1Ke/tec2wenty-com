'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const tabs = [
  { href: '/tech', label: 'Tech' },
  { href: '/energy', label: 'Energy' },
  { href: '/crypto', label: 'Crypto' },
]

export function SectorTabs() {
  const pathname = usePathname()

  return (
    <ul className="flex items-center gap-1">
      {tabs.map((tab) => {
        const active = pathname === tab.href
        return (
          <li key={tab.href}>
            <Link
              href={tab.href}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'block rounded-sm px-3 py-2 text-sm font-medium transition-colors hover:bg-electric hover:text-white focus-visible:bg-electric focus-visible:text-white focus-visible:outline-none',
                active ? 'bg-electric text-white' : 'text-muted-foreground',
              )}
            >
              {tab.label}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
