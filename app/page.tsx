import { Hero } from '@/components/hero'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter, Waitlist, WhatItDoes } from '@/components/sections'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <WhatItDoes />
        <Waitlist />
      </main>
      <SiteFooter />
    </>
  )
}
