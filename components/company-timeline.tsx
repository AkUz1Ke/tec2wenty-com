const milestones = [
  {
    date: '2023',
    title: 'The question',
    body: 'Placeholder copy. Why do strong businesses in fast-growing markets trade as if nobody has noticed them? The founding question behind TEC2WENTY.',
  },
  {
    date: '2024',
    title: 'Research',
    body: 'Placeholder copy. Months spent collecting filings, exchange data and on-the-ground notes across emerging and frontier markets.',
  },
  {
    date: '2025',
    title: 'First models',
    body: 'Placeholder copy. Early tracking models built to measure the gap between an idea and how the market prices it.',
  },
  {
    date: '2026',
    title: 'TEC2WENTY founded',
    body: 'Placeholder copy. The company is formally established in Blantyre, Malawi, with coverage across 30 hubs worldwide.',
  },
  {
    date: 'Next',
    title: 'Private beta',
    body: 'Placeholder copy. Opening the tracker to the first investors on the waitlist, with sector dashboards and the T20 hub.',
  },
]

export function CompanyTimeline() {
  return (
    <section aria-labelledby="timeline-heading" className="border-t border-border">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-20 lg:grid-cols-12 lg:py-28">
        <div className="flex flex-col gap-4 lg:col-span-4">
          <h2 id="timeline-heading" className="text-xs font-medium uppercase tracking-[0.25em] text-gold">
            Origins
          </h2>
          <p className="max-w-sm text-pretty text-2xl font-medium leading-snug tracking-tight text-foreground">
            How an unanswered question became an investment tracker.
          </p>
        </div>

        <ol className="relative flex flex-col lg:col-span-8">
          {milestones.map((item, index) => {
            const isLast = index === milestones.length - 1
            return (
              <li key={item.title} className="group relative flex gap-6 pb-14 last:pb-0 sm:gap-10">
                <div className="flex w-14 shrink-0 justify-end pt-0.5 sm:w-20">
                  <span className="font-mono text-sm tabular-nums text-muted-foreground transition-colors group-hover:text-electric">
                    {item.date}
                  </span>
                </div>

                <div className="relative flex shrink-0 flex-col items-center" aria-hidden="true">
                  <span
                    className={`mt-1.5 size-2.5 rounded-full border ${
                      isLast ? 'border-gold bg-background' : 'border-gold bg-gold'
                    } transition-colors group-hover:border-electric group-hover:bg-electric`}
                  />
                  {!isLast && <span className="mt-2 w-px flex-1 bg-border" />}
                </div>

                <div className="flex max-w-xl flex-col gap-2 pb-1">
                  <h3 className="text-lg font-medium text-foreground">{item.title}</h3>
                  <p className="text-pretty leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
