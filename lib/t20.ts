import { sectors, type Holding } from '@/lib/sectors'

export type RankedHolding = Holding & { sector: string; sectorSlug: string }

export function getTop20(): RankedHolding[] {
  return sectors
    .flatMap((sector) =>
      sector.holdings.map((holding) => ({ ...holding, sector: sector.label, sectorSlug: sector.slug })),
    )
    .sort((a, b) => b.change - a.change)
    .slice(0, 20)
}

export type MarketIndex = {
  name: string
  hub: string
  value: string
  delta: number
}

export const marketPulse: MarketIndex[] = [
  { name: 'S&P 500', hub: 'New York', value: '6,048.12', delta: 0.42 },
  { name: 'FTSE 100', hub: 'London', value: '8,312.70', delta: -0.18 },
  { name: 'JSE All Share', hub: 'Johannesburg', value: '86,904.5', delta: 0.96 },
  { name: 'Nifty 50', hub: 'Mumbai', value: '24,388.9', delta: 0.71 },
  { name: 'Bovespa', hub: 'São Paulo', value: '128,540', delta: -0.34 },
  { name: 'NGX All Share', hub: 'Lagos', value: '102,816', delta: 1.27 },
]

export type NewsItem = {
  id: string
  time: string
  sector: string
  hub: string
  headline: string
}

export const newsFeed: NewsItem[] = [
  {
    id: 'n1',
    time: '09:42',
    sector: 'Energy',
    hub: 'Lagos',
    headline: 'Placeholder: Nigerian upstream output rises as new licences come online.',
  },
  {
    id: 'n2',
    time: '09:15',
    sector: 'Tech',
    hub: 'Nairobi',
    headline: 'Placeholder: Mobile money volumes in East Africa post a record quarter.',
  },
  {
    id: 'n3',
    time: '08:58',
    sector: 'Crypto',
    hub: 'Global',
    headline: 'Placeholder: Stablecoin settlement grows along Gulf to South Asia corridors.',
  },
  {
    id: 'n4',
    time: '08:20',
    sector: 'Tech',
    hub: 'Mumbai',
    headline: 'Placeholder: Indian IT services guide higher on cloud migration demand.',
  },
  {
    id: 'n5',
    time: '07:46',
    sector: 'Energy',
    hub: 'São Paulo',
    headline: 'Placeholder: Brazilian producers lift dividends on higher pre-salt output.',
  },
  {
    id: 'n6',
    time: '07:05',
    sector: 'Tech',
    hub: 'Blantyre',
    headline: 'Placeholder: Malawi fintech partnerships widen access to digital savings.',
  },
]
