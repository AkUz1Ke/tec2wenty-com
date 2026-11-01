import { Wordmark } from '@/components/wordmark'

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6">
      <a href="#" className="text-xl" aria-label="TEC2WENTY home">
        <Wordmark />
      </a>
      <nav aria-label="Primary" className="flex items-center gap-8 text-sm">
        <a href="#how" className="hidden text-muted-foreground transition-colors hover:text-foreground sm:inline">
          Product
        </a>
        <a
          href="#waitlist"
          className="rounded-sm border border-input px-4 py-2 font-medium text-foreground transition-colors hover:border-gold hover:text-gold"
        >
          Join waitlist
        </a>
      </nav>
    </header>
  )
}
