import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SectorDashboard } from '@/components/sector-dashboard'
import { SiteFooter } from '@/components/sections'
import { SiteHeader } from '@/components/site-header'
import { getSector, sectors } from '@/lib/sectors'

export const dynamicParams = false

export function generateStaticParams() {
  return sectors.map((sector) => ({ sector: sector.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ sector: string }> }): Promise<Metadata> {
  const { sector: slug } = await params
  const sector = getSector(slug)
  if (!sector) return {}
  return {
    title: `${sector.title} dashboard | TEC2WENTY`,
    description: sector.summary,
  }
}

export default async function SectorPage({ params }: { params: Promise<{ sector: string }> }) {
  const { sector: slug } = await params
  const sector = getSector(slug)
  if (!sector) notFound()

  return (
    <>
      <SiteHeader />
      <main>
        <SectorDashboard sector={sector} />
      </main>
      <SiteFooter />
    </>
  )
}
