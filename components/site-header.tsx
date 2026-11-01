import Link from 'next/link'
import { SectorTabs } from '@/components/sector-tabs'
import { Wordmark } from '@/components/wordmark'

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-6">
      <Link href="/" className="text-xl" aria-label="TEC2WENTY home">
        <Wordmark />
      </Link>
      <nav aria-label="Primary" className="flex items-center gap-6 text-sm">
        <SectorTabs />
        <Link
          href="/#waitlist"
          className="hidden rounded-sm border border-input px-4 py-2 font-medium text-foreground transition-colors hover:border-gold hover:text-gold sm:inline-block"
        >
          Join waitlist
        </Link>
      </nav>
    </header>
  )
}
