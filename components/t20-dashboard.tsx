import Link from 'next/link'
import { getTop20, marketPulse, newsFeed } from '@/lib/t20'
import { cn } from '@/lib/utils'

function formatDelta(delta: number) {
  const sign = delta > 0 ? '+' : ''
  return `${sign}${delta.toFixed(2)}%`
}

function deltaClass(delta: number) {
  return delta > 0 ? 'text-gold' : 'text-muted-foreground'
}

function MarketPulse() {
  return (
    <section aria-labelledby="pulse-heading" className="mt-8">
      <h2 id="pulse-heading" className="sr-only">
        Market pulse
      </h2>
      <dl className="grid grid-cols-2 border-l border-t border-border md:grid-cols-3 xl:grid-cols-6">
        {marketPulse.map((index) => (
          <div key={index.name} className="border-b border-r border-border p-5">
            <dt className="flex items-baseline justify-between gap-2 text-xs text-muted-foreground">
              <span>{index.name}</span>
              <span className="font-mono">{index.hub}</span>
            </dt>
            <dd className="mt-3 text-xl font-medium tabular-nums">{index.value}</dd>
            <dd className={cn('mt-1 font-mono text-xs tabular-nums', deltaClass(index.delta))}>
              {formatDelta(index.delta)}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Top20Table() {
  const top20 = getTop20()

  return (
    <section aria-labelledby="top20-heading" className="border border-border">
      <div className="flex items-baseline justify-between gap-4 border-b border-border px-6 py-4">
        <h2 id="top20-heading" className="text-sm font-medium">
          Consolidated top 20
        </h2>
        <p className="text-xs text-muted-foreground">Ranked by 24H move, all sectors</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-border text-left text-xs text-muted-foreground">
              <th scope="col" className="w-12 px-6 py-3 font-normal">#</th>
              <th scope="col" className="px-3 py-3 font-normal">Ticker</th>
              <th scope="col" className="px-3 py-3 font-normal">Name</th>
              <th scope="col" className="px-3 py-3 font-normal">Sector</th>
              <th scope="col" className="px-3 py-3 font-normal">Hub</th>
              <th scope="col" className="px-3 py-3 text-right font-normal">Price</th>
              <th scope="col" className="px-6 py-3 text-right font-normal">24H</th>
            </tr>
          </thead>
          <tbody>
            {top20.map((h, i) => (
              <tr
                key={`${h.sectorSlug}-${h.ticker}`}
                className="border-b border-border transition-colors last:border-b-0 hover:bg-electric/15"
              >
                <td className="px-6 py-3 font-mono tabular-nums text-muted-foreground">
                  {String(i + 1).padStart(2, '0')}
                </td>
                <td className="px-3 py-3 font-mono font-medium">{h.ticker}</td>
                <td className="px-3 py-3">{h.name}</td>
                <td className="px-3 py-3">
                  <Link
                    href={`/${h.sectorSlug}`}
                    className="rounded-sm px-1.5 py-0.5 text-muted-foreground transition-colors hover:bg-electric hover:text-white focus-visible:bg-electric focus-visible:text-white focus-visible:outline-none"
                  >
                    {h.sector}
                  </Link>
                </td>
                <td className="px-3 py-3 text-muted-foreground">{h.region}</td>
                <td className="px-3 py-3 text-right font-mono tabular-nums">
                  {h.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </td>
                <td className={cn('px-6 py-3 text-right font-mono tabular-nums', deltaClass(h.change))}>
                  {formatDelta(h.change)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function NewsFeed() {
  return (
    <section aria-labelledby="news-heading" className="border border-border">
      <div className="flex items-baseline justify-between gap-4 border-b border-border px-6 py-4">
        <h2 id="news-heading" className="text-sm font-medium">
          Market news
        </h2>
        <p className="font-mono text-xs text-muted-foreground">GMT</p>
      </div>
      <ol>
        {newsFeed.map((item) => (
          <li key={item.id} className="border-b border-border px-6 py-5 last:border-b-0">
            <article>
              <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
                <time>{item.time}</time>
                <span aria-hidden="true" className="h-px w-3 bg-border" />
                <span className="text-gold">{item.sector}</span>
                <span>{item.hub}</span>
              </div>
              <h3 className="mt-2 leading-relaxed text-pretty">{item.headline}</h3>
            </article>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function T20Dashboard() {
  return (
    <div className="mx-auto w-full max-w-7xl px-6 pb-24 pt-8 md:pt-12">
      <div className="flex flex-col gap-4 border-b border-border pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">Main hub</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-balance md:text-5xl">
            T<span className="text-electric">20</span>
          </h1>
          <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground text-pretty">
            News, market changes and the sitewide top 20 across every TEC2WENTY sector, in one place.
          </p>
        </div>
        <p className="font-mono text-xs text-muted-foreground">Sample data, not live</p>
      </div>

      <MarketPulse />

      <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_1fr]">
        <Top20Table />
        <NewsFeed />
      </div>
    </div>
  )
}
