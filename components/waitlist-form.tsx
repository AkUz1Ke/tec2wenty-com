'use client'

import { useActionState } from 'react'
import { ArrowRight } from 'lucide-react'
import { joinWaitlist, type WaitlistState } from '@/app/actions'

const initialState: WaitlistState = { status: 'idle', message: '' }

export function WaitlistForm() {
  const [state, formAction, pending] = useActionState(joinWaitlist, initialState)

  if (state.status === 'success') {
    return (
      <p role="status" className="flex items-center gap-3 border-t border-gold pt-5 text-base text-foreground">
        <span className="size-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
        {state.message}
      </p>
    )
  }

  return (
    <form action={formAction} className="flex w-full flex-col gap-3" noValidate>
      <label htmlFor="waitlist-email" className="sr-only">
        Email address
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="waitlist-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@fund.com"
          aria-invalid={state.status === 'error'}
          aria-describedby="waitlist-message"
          className="h-12 flex-1 rounded-sm border border-input bg-transparent px-4 text-base text-foreground placeholder:text-muted-foreground transition-colors focus:border-gold focus:outline-none"
        />
        <button
          type="submit"
          disabled={pending}
          className="group inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-foreground px-6 text-sm font-medium uppercase tracking-widest text-background transition-colors hover:bg-electric hover:text-white focus-visible:bg-electric focus-visible:text-white focus-visible:outline-none disabled:opacity-60"
        >
          {pending ? 'Joining' : 'Join waitlist'}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </button>
      </div>
      <p
        id="waitlist-message"
        aria-live="polite"
        className={state.status === 'error' ? 'text-sm text-destructive' : 'text-sm text-muted-foreground'}
      >
        {state.status === 'error' ? state.message : 'No spam. One email when access opens.'}
      </p>
    </form>
  )
}
