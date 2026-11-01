import Image from 'next/image'

type Founder = {
  name: string
  role: string
  location: string
  photo?: string
  bio: string[]
  links: { label: string; href: string }[]
}

const founder: Founder = {
  name: 'Founder Name',
  role: 'Founder & Chief Investment Officer',
  location: 'Blantyre, Malawi',
  photo: undefined,
  bio: [
    'Placeholder copy. A short introduction to the founder: background, the markets they know first-hand, and the experience that shaped the way TEC2WENTY looks at opportunity.',
    'Placeholder copy. Why fast-growing markets, and why ideas that the market has not yet priced in deserve the same rigour as the established centres.',
  ],
  links: [
    { label: 'LinkedIn', href: '#' },
    { label: 'Email', href: '/contact' },
  ],
}

export function FounderBio() {
  return (
    <section aria-labelledby="founder-heading" className="border-t border-border">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-20 lg:grid-cols-12 lg:py-28">
        <h2 id="founder-heading" className="text-xs font-medium uppercase tracking-[0.25em] text-gold lg:col-span-4">
          Founder
        </h2>

        <div className="flex flex-col gap-10 sm:flex-row lg:col-span-8">
          <figure className="w-full shrink-0 sm:w-64">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-border bg-card">
              {founder.photo ? (
                <Image
                  src={founder.photo}
                  alt={`Portrait of ${founder.name}`}
                  fill
                  sizes="(min-width: 640px) 256px, 100vw"
                  className="object-cover grayscale"
                />
              ) : (
                <div
                  className="flex h-full w-full items-center justify-center"
                  style={{
                    backgroundImage: 'radial-gradient(circle, var(--border) 1px, transparent 1px)',
                    backgroundSize: '12px 12px',
                  }}
                >
                  <span className="bg-card px-3 py-1 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    Photo
                  </span>
                </div>
              )}
              <span className="absolute left-0 top-0 size-3 border-l border-t border-gold" aria-hidden="true" />
              <span className="absolute bottom-0 right-0 size-3 border-b border-r border-gold" aria-hidden="true" />
            </div>
            <figcaption className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {founder.location}
            </figcaption>
          </figure>

          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <p className="text-2xl font-medium tracking-tight text-foreground">{founder.name}</p>
              <p className="text-sm text-gold">{founder.role}</p>
            </div>
            {founder.bio.map((paragraph) => (
              <p key={paragraph} className="max-w-xl text-pretty leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
            <ul className="flex gap-6 pt-2">
              {founder.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-foreground underline-offset-4 transition-colors hover:text-electric hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
