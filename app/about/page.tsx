import type { Metadata } from 'next'
import { CompanyTimeline } from '@/components/company-timeline'
import { FounderBio } from '@/components/founder-bio'
import { SiteFooter } from '@/components/sections'
import { SiteHeader } from '@/components/site-header'

export const metadata: Metadata = {
  title: 'About | TEC2WENTY',
  description: 'TEC2WENTY builds disciplined investment tracking for investors in every market, from New York to Blantyre.',
}

const principles = [
  {
    title: 'Precision',
    body: 'Every figure is traceable to its source. Placeholder copy describing data provenance and reconciliation.',
  },
  {
    title: 'Coverage',
    body: 'Established centres and frontier markets, weighted equally in our attention. Placeholder copy describing global reach.',
  },
  {
    title: 'Restraint',
    body: 'Fewer signals, better decisions. Placeholder copy describing a focused, noise-free product.',
  },
]

const facts = [
  { label: 'Founded', value: '2026' },
  { label: 'Markets covered', value: '40+' },
  { label: 'Hubs tracked', value: '30' },
  { label: 'Home hub', value: 'Blantyre' },
]

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 pb-20 pt-12 lg:pb-28 lg:pt-20">
          <h1 className="text-xs font-medium uppercase tracking-[0.25em] text-gold">About</h1>
          <p className="max-w-3xl text-balance text-4xl font-medium leading-tight tracking-tight text-foreground sm:text-5xl">
            Ideas with purpose, measured with discipline.
          </p>
          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            TEC2WENTY is an investment tracker built for people who think in decades. We focus on fast-growing markets,
            where good ideas are not always reflected in the price, and track them with the same rigour as established
            centres.
          </p>
        </section>

        <CompanyTimeline />

        <FounderBio />

        <section aria-label="Key facts" className="border-t border-border">
          <dl className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-px bg-border lg:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col gap-2 bg-background px-6 py-10">
                <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{fact.label}</dt>
                <dd className="font-mono text-3xl font-medium tabular-nums text-foreground">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="border-t border-border">
          <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-20 lg:grid-cols-12 lg:py-28">
            <h2 className="text-xs font-medium uppercase tracking-[0.25em] text-gold lg:col-span-4">Principles</h2>
            <ul className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
              {principles.map((item, index) => (
                <li key={item.title} className="flex flex-col gap-3">
                  <span className="font-mono text-xs text-gold">{String(index + 1).padStart(2, '0')}</span>
                  <h3 className="text-lg font-medium text-foreground">{item.title}</h3>
                  <p className="text-pretty leading-relaxed text-muted-foreground">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
