import type { Metadata } from 'next'
import { SiteFooter } from '@/components/sections'
import { SiteHeader } from '@/components/site-header'

export const metadata: Metadata = {
  title: 'Contact | TEC2WENTY',
  description: 'Get in touch with TEC2WENTY for general enquiries, partnerships and press.',
}

const channels = [
  { label: 'General enquiries', email: 'hello@tec2wenty.com' },
  { label: 'Partnerships', email: 'partners@tec2wenty.com' },
  { label: 'Press', email: 'press@tec2wenty.com' },
]

const offices = [
  { city: 'Blantyre', country: 'Malawi', detail: 'Placeholder address line' },
  { city: 'London', country: 'United Kingdom', detail: 'Placeholder address line' },
  { city: 'Dubai', country: 'United Arab Emirates', detail: 'Placeholder address line' },
]

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 pb-20 pt-12 lg:pb-28 lg:pt-20">
          <h1 className="text-xs font-medium uppercase tracking-[0.25em] text-gold">Contact</h1>
          <p className="max-w-3xl text-balance text-4xl font-medium leading-tight tracking-tight text-foreground sm:text-5xl">
            Speak with the team.
          </p>
          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            We reply to every message within two business days. Placeholder copy for contact expectations.
          </p>
        </section>

        <section aria-labelledby="channels-heading" className="border-t border-border">
          <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-20 lg:grid-cols-12">
            <h2 id="channels-heading" className="text-xs font-medium uppercase tracking-[0.25em] text-gold lg:col-span-4">
              Email
            </h2>
            <ul className="flex flex-col lg:col-span-8">
              {channels.map((channel) => (
                <li
                  key={channel.email}
                  className="flex flex-col gap-1 border-b border-border py-5 first:pt-0 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <span className="text-muted-foreground">{channel.label}</span>
                  <a
                    href={`mailto:${channel.email}`}
                    className="-mx-2 rounded-sm px-2 py-1 font-mono text-lg text-foreground transition-colors hover:bg-electric hover:text-white focus-visible:bg-electric focus-visible:text-white focus-visible:outline-none"
                  >
                    {channel.email}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="offices-heading" className="border-t border-border">
          <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-20 lg:grid-cols-12 lg:pb-28">
            <h2 id="offices-heading" className="text-xs font-medium uppercase tracking-[0.25em] text-gold lg:col-span-4">
              Offices
            </h2>
            <ul className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
              {offices.map((office) => (
                <li key={office.city} className="flex flex-col gap-1">
                  <span className="text-lg font-medium text-foreground">{office.city}</span>
                  <span className="text-muted-foreground">{office.country}</span>
                  <span className="text-sm text-muted-foreground">{office.detail}</span>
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
