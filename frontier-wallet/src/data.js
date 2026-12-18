// FRONTIER economy data — all values are FIXED (no trading between in-game
// currencies). Pixel Coin is the base currency, anchored to 100 grain units,
// retail-priced per country in COUNTRIES.

export const IMG = {
  dynasty: '/assets/dynasty.jpg',
  barcard: '/assets/barcard.jpg',
  hextoken: '/assets/hextoken.jpg',
  banco: '/assets/banco.jpg',
  azer: '/assets/azer.jpg',
  blackvisa: '/assets/blackvisa.jpg',
  premier: '/assets/premier.jpg',
  medspa: '/assets/medspa.jpg',
  goldblack: '/assets/goldblack.jpg',
  revolut: '/assets/revolut.jpg',
  monolith: '/assets/monolith.jpg',
  litefy: '/assets/litefy.jpg',
  walletui: '/assets/walletui.jpg',
}

export const PC_EARS = 100 // 1 Pixel Coin = 100 grain units (real-world anchor)

// Retail price of one grain unit per country, approx. Dec 2026.
// Anchor data: SA white maize spot ~R3,735/t (SAFEX, Nov 2026);
// world benchmark $210/t (IMF, Nov 2026). Retail-adjusted per market.
export const COUNTRIES = [
  { code: 'ZA', name: 'South Africa', flag: '🇿🇦', cur: 'R', ear: 9.5 },
  { code: 'US', name: 'United States', flag: '🇺🇸', cur: '$', ear: 0.65 },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧', cur: '£', ear: 0.75 },
  { code: 'DE', name: 'Germany', flag: '🇩🇪', cur: '€', ear: 0.9 },
  { code: 'FR', name: 'France', flag: '🇫🇷', cur: '€', ear: 0.95 },
  { code: 'BR', name: 'Brazil', flag: '🇧🇷', cur: 'R$', ear: 1.8 },
  { code: 'IN', name: 'India', flag: '🇮🇳', cur: '₹', ear: 18 },
  { code: 'AE', name: 'UAE', flag: '🇦🇪', cur: 'AED', ear: 2.2 },
  { code: 'SA', name: 'Saudi Arabia', flag: '🇸🇦', cur: 'SAR', ear: 5 },
  { code: 'NG', name: 'Nigeria', flag: '🇳🇬', cur: '₦', ear: 1500 },
  { code: 'KE', name: 'Kenya', flag: '🇰🇪', cur: 'KSh', ear: 120 },
  { code: 'ZM', name: 'Zambia', flag: '🇿🇲', cur: 'ZK', ear: 30 },
  { code: 'JP', name: 'Japan', flag: '🇯🇵', cur: '¥', ear: 90 },
  { code: 'AU', name: 'Australia', flag: '🇦🇺', cur: 'A$', ear: 0.95 },
  { code: 'CA', name: 'Canada', flag: '🇨🇦', cur: 'C$', ear: 0.9 },
  { code: 'MX', name: 'Mexico', flag: '🇲🇽', cur: 'MX$', ear: 12 },
]

// Gemstones — fixed PC values, not tradeable against each other.
export const GEMS = {
  jade: { name: 'Jade', color: '#1f9d6b', value: 25 },
  amber: { name: 'Amber', color: '#ffb43a', value: 18 },
  ruby: { name: 'Ruby', color: '#e0113c', value: 220 },
  sapphire: { name: 'Sapphire', color: '#2f6fe0', value: 150 },
  emerald: { name: 'Emerald', color: '#27d17f', value: 300 },
  opal: { name: 'Opal', color: '#c8e6ec', value: 90 },
  diamond: { name: 'Diamond', color: '#eef6ff', value: 1200 },
}
export const GEM_ORDER = ['jade', 'amber', 'ruby', 'sapphire', 'emerald', 'opal', 'diamond']

// Gold mints & bullion — fixed PC values per item.
export const GOLD = {
  'aurex-1g': { name: 'Aurex 1g Bar', mint: 'Aurex Mint', g: 1, value: 12, kind: 'bar' },
  'aurex-5g': { name: 'Aurex 5g Bar', mint: 'Aurex Mint', g: 5, value: 55, kind: 'bar' },
  'aurex-20g': { name: 'Aurex 20g Bar', mint: 'Aurex Mint', g: 20, value: 210, kind: 'bar' },
  'aurex-100g': { name: 'Aurex 100g Bar', mint: 'Aurex Mint', g: 100, value: 1000, kind: 'bar' },
  'azer-20g': { name: 'AzerGold 20g Coin', mint: 'Azer Mint', g: 20, value: 230, kind: 'coin' },
}

// Heritage numismatics — fixed PC values.
export const HERITAGE = {
  dynasty: { name: 'Dynasty Coin', value: 60, img: IMG.dynasty },
  hex: { name: 'Hex Token', value: 40, img: IMG.hextoken },
  banco: { name: 'Banco Porto Coin', value: 80, img: IMG.banco },
}

// Subscription cards — monthly PC price, perks, and purchase rights.
export const CARDS = [
  {
    id: 'obsidian', name: 'Obsidian', img: IMG.blackvisa, accent: '#4a5160', price: 0, tag: 'Free starter',
    perks: ['Daily claim: up to 3 free match tickets', 'All base vault access'],
    limits: { maxEntry: 200, maxCar: 25000, gold: false, cars: true, skis: true, freePerDay: 3, bonus: 0, monthly: 0, boost: 0 },
  },
  {
    id: 'serenity', name: 'Serenity', img: IMG.medspa, accent: '#2a3a5f', price: 150, tag: 'Wellness tier',
    perks: ['Reward boost +1%', 'Priority match queue'],
    limits: { maxEntry: 500, maxCar: 60000, gold: true, cars: true, skis: true, freePerDay: 3, bonus: 0, monthly: 0, boost: 1 },
  },
  {
    id: 'premier', name: 'Premier', img: IMG.premier, accent: '#25d17f', price: 400, tag: 'Everyday glow',
    perks: ['Reward boost +3%', 'Signature shimmer finish'],
    limits: { maxEntry: 5000, maxCar: 250000, gold: true, cars: true, skis: true, freePerDay: 3, bonus: 0, monthly: 0, boost: 3 },
  },
  {
    id: 'ignite', name: 'Ignite', img: IMG.litefy, accent: '#ff6a00', price: 600, tag: 'Top-up bonus',
    perks: ['+10% on every top-up', 'Reward boost +1%'],
    limits: { maxEntry: 2000, maxCar: 150000, gold: true, cars: true, skis: true, freePerDay: 3, bonus: 10, monthly: 0, boost: 1 },
  },
  {
    id: 'titan', name: 'Titan', img: IMG.revolut, accent: '#aab4c2', price: 900, tag: 'Brushed steel',
    perks: ['Reward boost +2%', '2 free vehicle tune-ups / month'],
    limits: { maxEntry: 5000, maxCar: 400000, gold: true, cars: true, skis: true, freePerDay: 3, bonus: 0, monthly: 0, boost: 2 },
  },
  {
    id: 'monolith', name: 'Monolith', img: IMG.monolith, accent: '#3c4048', price: 2000, tag: 'Alpine specialist',
    perks: ['Reward boost +2%', 'Skis & gems only — cars locked'],
    limits: { maxEntry: 1000, maxCar: 0, gold: true, cars: false, skis: true, freePerDay: 3, bonus: 0, monthly: 0, boost: 2 },
  },
  {
    id: 'aurum', name: 'Aurum', img: IMG.azer, accent: '#f2c14e', price: 1500, tag: 'Bullion tier',
    perks: ['1 × 100g Aurex bar every quarter', 'Reward boost +4%', 'Unlimited entry & vehicles'],
    limits: { maxEntry: Infinity, maxCar: Infinity, gold: true, cars: true, skis: true, freePerDay: 4, bonus: 0, monthly: 0, boost: 4 },
  },
  {
    id: 'vault', name: 'Vault', img: IMG.goldblack, accent: '#d4a437', price: 3000, tag: 'Ultimate',
    perks: ['+500 PC monthly credit', 'Reward boost +5%', 'No purchase limits', '4 free tickets / day'],
    limits: { maxEntry: Infinity, maxCar: Infinity, gold: true, cars: true, skis: true, freePerDay: 4, bonus: 0, monthly: 500, boost: 5 },
  },
]

// Vehicles — cars and skis. Prices mix multiple fixed currencies.
export const VEHICLES = [
  { id: 'circuit', name: 'Circuit 120', class: 'Street', price: { pc: 1200 }, stats: { top: 180, acc: 9.1 }, style: 'street', color: '#2f6bff' },
  { id: 'vector', name: 'Vector GT', class: 'GT', price: { pc: 8500, amber: 2 }, stats: { top: 240, acc: 4.9 }, style: 'gt', color: '#e8442e' },
  { id: 'nova', name: 'Nova R', class: 'Coupe', price: { pc: 18000, sapphire: 1 }, stats: { top: 285, acc: 3.8 }, style: 'coupe', color: '#dfe4ec' },
  { id: 'titanx', name: 'Titan X', class: 'Muscle', price: { pc: 45000, 'aurex-20g': 1 }, stats: { top: 300, acc: 3.4 }, style: 'muscle', color: '#171a20' },
  { id: 'phantom', name: 'Phantom RS', class: 'Hyper', price: { pc: 120000, diamond: 1, 'aurex-100g': 1 }, stats: { top: 350, acc: 2.6 }, style: 'hyper', color: '#d4a437' },
  { id: 'frost', name: 'Frost Blade', class: 'Ski', price: { pc: 3500, jade: 4 }, stats: { top: 140, acc: 7.7 }, style: 'ski', color: '#57d8e8' },
  { id: 'aurora', name: 'Aurora Skid', class: 'Ski', price: { pc: 9000, opal: 1 }, stats: { top: 165, acc: 5.2 }, style: 'ski', color: '#ff8a2a' },
]

// Matches — entry cost, prize, minimum card tier (index into CARDS).
export const MATCHES = [
  { id: 'm1', name: 'City Sprint', entry: { pc: 50 }, prize: 400, min: 0 },
  { id: 'm2', name: 'Downtown Drift', entry: { pc: 150 }, prize: 1200, min: 0 },
  { id: 'm3', name: 'Alpine Run', entry: { pc: 250 }, prize: 2000, min: 0, ski: true },
  { id: 'm4', name: 'Harbor Night GP', entry: { pc: 500 }, prize: 4000, min: 2 },
  { id: 'm5', name: 'Championship Final', entry: { pc: 2500 }, prize: 25000, min: 5 },
  { id: 'm6', name: 'Million Club', entry: { pc: 5000, amber: 1 }, prize: 100000, min: 6 },
]
