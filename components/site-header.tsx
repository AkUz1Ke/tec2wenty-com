import Link from 'next/link'
import { SectorTabs } from '@/components/sector-tabs'
import { Wordmark } from '@/components/wordmark'

export function SiteHeader() {
  return (
    <header className="mx-auto grid w-full max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-6 py-6 lg:grid-cols-[1fr_auto_1fr]">
      <Link href="/" className="justify-self-start text-xl" aria-label="TEC2WENTY home">
        <Wordmark />
      </Link>
      <nav
        aria-label="Primary"
        className="col-span-2 row-start-2 -mx-6 overflow-x-auto px-6 lg:col-span-1 lg:row-start-auto lg:mx-0 lg:justify-self-center lg:px-0"
      >
        <SectorTabs />
      </nav>
      <Link
        href="/#waitlist"
        className="justify-self-end whitespace-nowrap rounded-sm border border-input px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-electric hover:bg-electric hover:text-white focus-visible:border-electric focus-visible:bg-electric focus-visible:text-white focus-visible:outline-none"
      >
        Join waitlist
      </Link>
    </header>
  )
}
