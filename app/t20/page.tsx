import type { Metadata } from 'next'
import { SiteFooter } from '@/components/sections'
import { SiteHeader } from '@/components/site-header'
import { T20Dashboard } from '@/components/t20-dashboard'

export const metadata: Metadata = {
  title: 'T20 | TEC2WENTY',
  description: 'Market news, index changes and the consolidated top 20 across every TEC2WENTY sector.',
}

export default function T20Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <T20Dashboard />
      </main>
      <SiteFooter />
    </>
  )
}
