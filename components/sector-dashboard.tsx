import { seriesFor, type Sector } from '@/lib/sectors'
import { cn } from '@/lib/utils'

function formatDelta(delta: number) {
  const sign = delta > 0 ? '+' : ''
  return `${sign}${delta.toFixed(2)}%`
}

function deltaClass(delta: number) {
  if (delta > 0) return 'text-gold'
  if (delta < 0) return 'text-muted-foreground'
  return 'text-muted-foreground'
}

function PerformanceChart({ seed }: { seed: number }) {
  const series = seriesFor(seed)
  const width = 800
  const height = 240
  const min = Math.min(...series)
  const max = Math.max(...series)
  const range = max - min || 1
  const points = series
    .map((value, i) => {
      const x = (i / (series.length - 1)) * width
      const y = height - ((value - min) / range) * (height - 16) - 8
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')
  const change = ((series[series.length - 1] - series[0]) / series[0]) * 100

  return (
    <section aria-labelledby="performance-heading" className="border border-border p-6">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="performance-heading" className="text-sm font-medium text-muted-foreground">
          Performance, 90 days
        </h2>
        <p className={cn('font-mono text-sm tabular-nums', deltaClass(change))}>{formatDelta(change)}</p>
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        className="mt-6 h-48 w-full md:h-60"
        role="img"
        aria-label={`Sector performance over 90 days, ${formatDelta(change)}`}
      >
        {[0.25, 0.5, 0.75].map((f) => (
          <line
            key={f}
            x1="0"
            x2={width}
            y1={height * f}
            y2={height * f}
            stroke="rgb(255 255 255 / 0.06)"
            strokeDasharray="2 6"
          />
        ))}
        <polyline
          points={points}
          fill="none"
          stroke="#D9B24C"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="mt-3 flex justify-between font-mono text-xs text-muted-foreground">
        <span>90D</span>
        <span>60D</span>
        <span>30D</span>
        <span>Today</span>
      </div>
    </section>
  )
}

export function SectorDashboard({ sector }: { sector: Sector }) {
  return (
    <div className="mx-auto w-full max-w-7xl px-6 pb-24 pt-8 md:pt-12">
      <div className="flex flex-col gap-4 border-b border-border pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">Dashboard</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-balance md:text-5xl">{sector.title}</h1>
          <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground text-pretty">{sector.summary}</p>
        </div>
        <p className="font-mono text-xs text-muted-foreground">Sample data, not live</p>
      </div>

      <dl className="mt-8 grid grid-cols-2 border-l border-t border-border lg:grid-cols-4">
        {sector.metrics.map((metric) => (
          <div key={metric.label} className="border-b border-r border-border p-6">
            <dt className="text-xs text-muted-foreground">{metric.label}</dt>
            <dd className="mt-3 text-2xl font-medium tabular-nums">{metric.value}</dd>
            <dd className={cn('mt-1 font-mono text-xs tabular-nums', deltaClass(metric.delta))}>
              {formatDelta(metric.delta)}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-8">
        <PerformanceChart seed={sector.seed} />
      </div>

      <section aria-labelledby="holdings-heading" className="mt-8 border border-border">
        <h2 id="holdings-heading" className="border-b border-border px-6 py-4 text-sm font-medium text-muted-foreground">
          Tracked positions
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs text-muted-foreground">
                <th scope="col" className="px-6 py-3 font-normal">Ticker</th>
                <th scope="col" className="px-6 py-3 font-normal">Name</th>
                <th scope="col" className="px-6 py-3 font-normal">Exchange hub</th>
                <th scope="col" className="px-6 py-3 text-right font-normal">Price</th>
                <th scope="col" className="px-6 py-3 text-right font-normal">24H</th>
                <th scope="col" className="px-6 py-3 text-right font-normal">Weight</th>
              </tr>
            </thead>
            <tbody>
              {sector.holdings.map((h) => (
                <tr key={h.ticker} className="border-b border-border last:border-b-0">
                  <td className="px-6 py-4 font-mono font-medium">{h.ticker}</td>
                  <td className="px-6 py-4">{h.name}</td>
                  <td className="px-6 py-4 text-muted-foreground">{h.region}</td>
                  <td className="px-6 py-4 text-right font-mono tabular-nums">
                    {h.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </td>
                  <td className={cn('px-6 py-4 text-right font-mono tabular-nums', deltaClass(h.change))}>
                    {formatDelta(h.change)}
                  </td>
                  <td className="px-6 py-4 text-right font-mono tabular-nums text-muted-foreground">
                    {h.weight.toFixed(1)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
