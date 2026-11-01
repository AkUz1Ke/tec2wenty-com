import { WaitlistForm } from '@/components/waitlist-form'
import { Wordmark } from '@/components/wordmark'

const FEATURES = [
  {
    title: 'Consolidate',
    body: 'Bring brokerage, custody and private positions into a single ledger. Placeholder copy describing account aggregation.',
  },
  {
    title: 'Measure',
    body: 'Exposure by region, sector and currency, recalculated as markets move. Placeholder copy describing analytics.',
  },
  {
    title: 'Decide',
    body: 'Record the thesis behind every position and review it against outcomes. Placeholder copy describing the journal.',
  },
]

export function WhatItDoes() {
  return (
    <section id="how" className="border-t border-border">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-20 lg:grid-cols-12 lg:py-28">
        <div className="flex flex-col gap-4 lg:col-span-4">
          <h2 className="text-xs font-medium uppercase tracking-[0.25em] text-gold">What it does</h2>
          <p className="text-balance text-3xl font-medium leading-tight tracking-tight text-foreground">
            Every position, every market, one disciplined view.
          </p>
        </div>
        <ul className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
          {FEATURES.map((feature) => (
            <li key={feature.title} className="flex flex-col gap-3">
              <h3 className="text-lg font-medium text-foreground">{feature.title}</h3>
              <p className="text-pretty text-base leading-relaxed text-muted-foreground">{feature.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Waitlist() {
  return (
    <section id="waitlist" className="scroll-mt-8 border-t border-border">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-6 py-20 lg:py-28">
        <div className="flex flex-col gap-4">
          <h2 className="text-xs font-medium uppercase tracking-[0.25em] text-gold">Early access</h2>
          <p className="text-balance text-3xl font-medium leading-tight tracking-tight text-foreground sm:text-4xl">
            Access opens in stages. Reserve your place.
          </p>
        </div>
        <WaitlistForm />
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <Wordmark className="text-base" />
        <p>{`© ${new Date().getFullYear()} TEC2WENTY. Not investment advice.`}</p>
      </div>
    </footer>
  )
}
