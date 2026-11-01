export type Holding = {
  ticker: string
  name: string
  region: string
  price: number
  change: number
  weight: number
}

export type Metric = {
  label: string
  value: string
  delta: number
}

export type Sector = {
  slug: string
  label: string
  title: string
  summary: string
  seed: number
  metrics: Metric[]
  holdings: Holding[]
}

export const sectors: Sector[] = [
  {
    slug: 'tech',
    label: 'Tech',
    title: 'Technology',
    summary: 'Semiconductors, cloud infrastructure and software across developed and frontier markets.',
    seed: 7,
    metrics: [
      { label: 'Sector index', value: '4,812.36', delta: 1.24 },
      { label: '30D volatility', value: '18.4%', delta: -0.6 },
      { label: 'Avg. P/E', value: '27.9x', delta: 0.3 },
      { label: 'Capital flows', value: '$2.1B', delta: 4.8 },
    ],
    holdings: [
      { ticker: 'NVDA', name: 'NVIDIA', region: 'New York', price: 142.18, change: 2.31, weight: 14.2 },
      { ticker: 'TSM', name: 'Taiwan Semiconductor', region: 'Taipei', price: 196.4, change: 1.12, weight: 11.8 },
      { ticker: 'ASML', name: 'ASML Holding', region: 'Amsterdam', price: 712.55, change: -0.84, weight: 9.6 },
      { ticker: 'SAP', name: 'SAP', region: 'Frankfurt', price: 241.02, change: 0.47, weight: 7.3 },
      { ticker: 'INFY', name: 'Infosys', region: 'Mumbai', price: 21.66, change: -0.29, weight: 5.1 },
      { ticker: 'NPN', name: 'Naspers', region: 'Johannesburg', price: 3920.0, change: 1.58, weight: 4.4 },
      { ticker: 'SCOM', name: 'Safaricom', region: 'Nairobi', price: 17.85, change: 2.94, weight: 3.8 },
      { ticker: 'SE', name: 'Sea Limited', region: 'Singapore', price: 118.2, change: -0.95, weight: 3.2 },
    ],
  },
  {
    slug: 'energy',
    label: 'Energy',
    title: 'Energy',
    summary: 'Upstream producers, utilities and the transition to renewables, with a focus on fast-growing producer markets.',
    seed: 19,
    metrics: [
      { label: 'Brent crude', value: '$78.42', delta: -1.06 },
      { label: 'Natural gas', value: '$3.18', delta: 2.4 },
      { label: 'Renewables index', value: '1,204.8', delta: 0.92 },
      { label: 'Avg. dividend yield', value: '4.6%', delta: 0.1 },
    ],
    holdings: [
      { ticker: 'XOM', name: 'Exxon Mobil', region: 'New York', price: 118.9, change: -0.72, weight: 12.4 },
      { ticker: 'SHEL', name: 'Shell', region: 'London', price: 34.61, change: 0.38, weight: 10.9 },
      { ticker: '2222', name: 'Saudi Aramco', region: 'Riyadh', price: 27.85, change: -0.18, weight: 9.2 },
      { ticker: 'SOL', name: 'Sasol', region: 'Johannesburg', price: 98.4, change: 1.94, weight: 6.7 },
      { ticker: 'SEPLAT', name: 'Seplat Energy', region: 'Lagos', price: 5600.0, change: 2.62, weight: 5.3 },
      { ticker: 'ORSTED', name: 'Orsted', region: 'Copenhagen', price: 412.3, change: -1.41, weight: 4.8 },
      { ticker: 'RELIANCE', name: 'Reliance Industries', region: 'Mumbai', price: 1286.4, change: 0.84, weight: 4.1 },
      { ticker: 'PETR4', name: 'Petrobras', region: 'São Paulo', price: 37.62, change: 1.33, weight: 3.9 },
    ],
  },
  {
    slug: 'crypto',
    label: 'Crypto',
    title: 'Crypto',
    summary: 'Digital assets, on-chain liquidity and stablecoin adoption across emerging corridors.',
    seed: 31,
    metrics: [
      { label: 'Total market cap', value: '$3.42T', delta: 2.87 },
      { label: 'BTC dominance', value: '57.1%', delta: 0.4 },
      { label: '24H volume', value: '$118.6B', delta: -3.2 },
      { label: 'Stablecoin supply', value: '$214.3B', delta: 0.8 },
    ],
    holdings: [
      { ticker: 'BTC', name: 'Bitcoin', region: 'Global', price: 96420.0, change: 2.14, weight: 38.5 },
      { ticker: 'ETH', name: 'Ethereum', region: 'Global', price: 3412.77, change: 3.06, weight: 21.2 },
      { ticker: 'SOL', name: 'Solana', region: 'Global', price: 188.4, change: -1.22, weight: 9.4 },
      { ticker: 'USDC', name: 'USD Coin', region: 'Global', price: 1.0, change: 0.0, weight: 8.1 },
      { ticker: 'LINK', name: 'Chainlink', region: 'Global', price: 21.36, change: 4.48, weight: 4.6 },
      { ticker: 'XRP', name: 'XRP', region: 'Global', price: 2.31, change: -0.57, weight: 3.9 },
      { ticker: 'TON', name: 'Toncoin', region: 'Global', price: 5.42, change: 5.12, weight: 2.4 },
      { ticker: 'AVAX', name: 'Avalanche', region: 'Global', price: 38.9, change: -2.08, weight: 2.1 },
    ],
  },
]

export function getSector(slug: string) {
  return sectors.find((sector) => sector.slug === slug)
}

export function seriesFor(seed: number, length = 90) {
  let state = seed
  const random = () => {
    state = (state * 16807) % 2147483647
    return state / 2147483647
  }
  const points: number[] = []
  let value = 100
  for (let i = 0; i < length; i++) {
    value += (random() - 0.46) * 3
    points.push(value)
  }
  return points
}
