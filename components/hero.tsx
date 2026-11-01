import { Globe } from '@/components/globe'

export function Hero() {
  return (
    <section className="relative mx-auto grid w-full max-w-7xl items-center gap-8 px-6 pb-16 pt-8 lg:grid-cols-12 lg:gap-4 lg:pb-24 lg:pt-4">
      <div className="flex flex-col gap-8 lg:col-span-5">
        <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
          <span className="h-px w-8 bg-gold" aria-hidden="true" />
          Investment tracker
        </p>
        <h1 className="text-balance text-5xl font-medium leading-none tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          Ideas with <span className="animate-color-cycle">purpose</span>.
        </h1>
        <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
          Built for fast-growing markets, where good ideas are not always reflected in the price. One
          quiet ledger for every position, from Blantyre to New York.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#waitlist"
            className="inline-flex h-12 items-center rounded-sm bg-foreground px-6 text-sm font-medium uppercase tracking-widest text-background transition-colors hover:bg-electric hover:text-white focus-visible:bg-electric focus-visible:text-white focus-visible:outline-none"
          >
            Request access
          </a>
          <a
            href="#how"
            className="inline-flex h-12 items-center rounded-sm px-4 text-sm font-medium uppercase tracking-widest text-muted-foreground transition-colors hover:bg-electric hover:text-white focus-visible:bg-electric focus-visible:text-white focus-visible:outline-none"
          >
            How it works
          </a>
        </div>
      </div>

      <div className="flex flex-col items-center gap-3 lg:col-span-7">
        <Globe className="aspect-square w-full max-w-[640px]" />
        <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
          42 hubs <span aria-hidden="true">·</span> Emerging and established markets{' '}
          <span aria-hidden="true">·</span> Drag to rotate
        </p>
      </div>
    </section>
  )
}
