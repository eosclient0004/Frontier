import { useEffect, useReducer } from 'react'
import { CARDS, COUNTRIES, GEMS, GEM_ORDER, GOLD, HERITAGE, MATCHES, PC_EARS, VEHICLES } from './data'

const KEY = 'frontier-wallet-v1'

export const todayStr = () => new Date().toISOString().slice(0, 10)
export const yesterdayStr = () => new Date(Date.now() - 864e5).toISOString().slice(0, 10)
export const fmt = (n) => new Intl.NumberFormat('en-US').format(Math.round(n))
export const money = (c, v) => `${c.cur} ${v < 100 ? v.toFixed(2) : fmt(v)}`

function seed() {
  return {
    pc: 25400,
    gems: { jade: 12, amber: 8, ruby: 2, sapphire: 3, emerald: 1, opal: 4, diamond: 1 },
    gold: { 'aurex-1g': 40, 'aurex-5g': 12, 'aurex-20g': 3, 'aurex-100g': 1, 'azer-20g': 2 },
    heritage: { dynasty: 2, hex: 6, banco: 3 },
    cards: Object.fromEntries(CARDS.map((c) => [c.id, { sub: c.price === 0, balance: c.price === 0 ? 500 : 0, renewed: c.price === 0 ? Date.now() : 0 }])),
    activeCard: 'obsidian',
    vehicles: { circuit: true },
    joined: {},
    freeTickets: 1, freeToday: 0, freeDate: todayStr(),
    streak: { last: '', days: 0 },
    history: [
      { t: Date.now() - 2 * 864e5, label: 'Welcome kit received', delta: '+25,400 PC' },
      { t: Date.now() - 864e5, label: 'Starter set minted', delta: '+40 × 1g bars' },
    ],
    onboarded: false,
    country: 'ZA',
  }
}

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const s = { ...seed(), ...JSON.parse(raw) }
      if (s.freeDate !== todayStr()) { s.freeDate = todayStr(); s.freeToday = 0 }
      return s
    }
  } catch (e) { /* fall through to seed */ }
  return seed()
}

function hist(st, label, delta) {
  st.history = [{ t: Date.now(), label, delta }, ...st.history].slice(0, 24)
}

function applyCost(st, cost) {
  let pc = cost.pc || 0
  const bal = st.cards[st.activeCard]
  const fromCard = Math.min(pc, bal.sub ? bal.balance : 0)
  pc -= fromCard
  if (fromCard > 0) bal.balance -= fromCard
  st.pc -= pc
  for (const [k, n] of Object.entries(cost)) {
    if (k === 'pc') continue
    if (GEMS[k]) st.gems[k] -= n
    else if (GOLD[k]) st.gold[k] -= n
    else if (HERITAGE[k]) st.heritage[k] -= n
  }
}

function afford(st, cost) {
  for (const [k, n] of Object.entries(cost)) {
    if (k === 'pc') {
      const bal = st.cards[st.activeCard]
      if (st.pc + (bal.sub ? bal.balance : 0) < n) return { ok: false, reason: 'Not enough Pixel Coins (wallet + active card)' }
    } else if (GEMS[k] && (st.gems[k] || 0) < n) return { ok: false, reason: `Need ${n} ${GEMS[k].name}` }
    else if (GOLD[k] && (st.gold[k] || 0) < n) return { ok: false, reason: `Need 1 × ${GOLD[k].name}` }
    else if (HERITAGE[k] && (st.heritage[k] || 0) < n) return { ok: false, reason: `Need ${n} ${HERITAGE[k].name}` }
  }
  return { ok: true }
}

function cardAllow(st, kind, cost) {
  const card = CARDS.find((c) => c.id === st.activeCard)
  const L = card.limits
  if (kind === 'car') {
    if (!L.cars) return { ok: false, reason: `${card.name} is a skis & gems card — cars are locked`, upgrade: true }
    if (isFinite(L.maxCar) && (cost.pc || 0) > L.maxCar) return { ok: false, reason: `${card.name} caps vehicles at ${fmt(L.maxCar)} PC`, upgrade: true }
    if (!L.gold && Object.keys(cost).some((k) => GOLD[k])) return { ok: false, reason: `${card.name} can't pay with gold bullion`, upgrade: true }
  }
  if (kind === 'match') {
    if (isFinite(L.maxEntry) && (cost.pc || 0) > L.maxEntry) return { ok: false, reason: `${card.name} caps match entry at ${fmt(L.maxEntry)} PC`, upgrade: true }
  }
  return { ok: true }
}

export function checkBuy(st, v) {
  const lim = cardAllow(st, 'car', v.price)
  if (!lim.ok) return lim
  return afford(st, v.price)
}
export function checkJoin(st, m) {
  const lim = cardAllow(st, 'match', m.entry)
  if (!lim.ok) return lim
  if (st.freeTickets > 0) return { ok: true, free: true }
  return afford(st, m.entry)
}

function clone(s) {
  return {
    ...s,
    gems: { ...s.gems }, gold: { ...s.gold }, heritage: { ...s.heritage },
    cards: { ...s.cards }, vehicles: { ...s.vehicles }, joined: { ...s.joined },
    history: [...s.history],
  }
}

function reducer(s, a) {
  const st = clone(s)
  switch (a.type) {
    case 'country': st.country = a.code; return st
    case 'onboarded': st.onboarded = true; return st
    case 'claim': {
      const today = todayStr()
      if (st.streak.last === today) return s
      const days = st.streak.last === yesterdayStr() ? st.streak.days + 1 : 1
      st.streak = { last: today, days }
      st.pc += 150
      const gem = GEM_ORDER[(days - 1) % 7]
      st.gems[gem] = (st.gems[gem] || 0) + 1
      let extra = ''
      if (st.freeToday < 3) { st.freeToday += 1; st.freeTickets += 1 }
      else { st.pc += 250; extra = ' · +250 PC (ticket cap)' }
      if (days % 7 === 0) { st.gems.amber += 2; st.pc += 1000 }
      hist(st, `Daily claim · Day ${days}`, `+150 PC · +1 ${GEMS[gem].name}${days % 7 === 0 ? ' · +2 Amber · +1,000 PC' : extra}`)
      return st
    }
    case 'activate': st.activeCard = a.id; return st
    case 'subscribe': {
      const def = CARDS.find((c) => c.id === a.id)
      if (st.pc < def.price) return s
      st.pc -= def.price
      const bal = st.cards[a.id]
      st.cards[a.id] = { sub: true, renewed: Date.now(), balance: bal.balance + def.limits.monthly }
      hist(st, `${def.name} subscription`, `−${fmt(def.price)} PC / mo`)
      return st
    }
    case 'unsub': {
      if (st.activeCard === a.id) st.activeCard = 'obsidian'
      st.cards[a.id] = { ...st.cards[a.id], sub: false }
      hist(st, `Cancelled ${CARDS.find((c) => c.id === a.id).name}`, '−0 PC')
      return st
    }
    case 'topup': {
      const def = CARDS.find((c) => c.id === a.cardId)
      const bal = st.cards[a.cardId]
      const total = bal.sub ? a.amount : def.price + a.amount
      if (a.source === 'wallet' && st.pc < total) return s
      if (a.source === 'wallet') st.pc -= total
      if (!bal.sub) st.cards[a.cardId] = { sub: true, renewed: Date.now(), balance: 0 }
      const bonus = Math.round((a.amount * def.limits.bonus) / 100)
      st.cards[a.cardId].balance += a.amount + bonus
      hist(st, `Top-up ${def.name}`, `+${fmt(a.amount + bonus)} PC${a.source === 'local' ? ' · local pay' : ''}`)
      return st
    }
    case 'buy': {
      const v = VEHICLES.find((x) => x.id === a.id)
      const chk = checkBuy(st, v)
      if (!chk.ok) return s
      applyCost(st, v.price)
      st.vehicles[v.id] = true
      hist(st, `Purchased ${v.name}`, `−${costLabel(v.price)}`)
      return st
    }
    case 'join': {
      const m = MATCHES.find((x) => x.id === a.id)
      const chk = checkJoin(st, m)
      if (!chk.ok) return s
      if (chk.free) {
        st.freeTickets -= 1
        if (st.freeDate === todayStr()) st.freeToday += 1
      } else applyCost(st, m.entry)
      st.joined[m.id] = true
      hist(st, `Joined ${m.name}`, chk.free ? 'Free ticket used' : `−${costLabel(m.entry)}`)
      return st
    }
    case 'renew': {
      let changed = false
      const now = Date.now()
      for (const c of CARDS) {
        const bal = st.cards[c.id]
        if (bal.sub && bal.renewed && now - bal.renewed > 30 * 864e5) {
          if (st.pc >= c.price) {
            st.pc -= c.price
            st.cards[c.id] = { ...bal, renewed: now, balance: bal.balance + c.limits.monthly }
            hist(st, `${c.name} auto-renewal`, `−${fmt(c.price)} PC`)
          } else {
            st.cards[c.id] = { ...bal, sub: false }
            hist(st, `${c.name} renewal failed`, 'Insufficient PC')
          }
          changed = true
        }
      }
      return changed ? st : s
    }
    default: return s
  }
}

export function costLabel(cost) {
  return Object.entries(cost).map(([k, n]) =>
    k === 'pc' ? `${fmt(n)} PC`
      : GEMS[k] ? `${n} ${GEMS[k].name}`
        : GOLD[k] ? `1× ${GOLD[k].name}`
          : `${n} ${HERITAGE[k].name}`).join(' + ')
}

export function portfolioPC(s) {
  let v = s.pc
  for (const [k, n] of Object.entries(s.gems)) v += n * GEMS[k].value
  for (const [k, n] of Object.entries(s.gold)) v += n * GOLD[k].value
  for (const [k, n] of Object.entries(s.heritage)) v += n * HERITAGE[k].value
  return v
}

export const cardRank = (id) => CARDS.findIndex((c) => c.id === id)

export function countryInfo(s) {
  const c = COUNTRIES.find((x) => x.code === s.country) || COUNTRIES[0]
  return { c, per: c.ear * PC_EARS } // local value of 1 PC
}

export function useWallet() {
  const [s, dispatch] = useReducer(reducer, undefined, load)
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(s)) } catch (e) { /* private mode */ }
  }, [s])
  useEffect(() => { dispatch({ type: 'renew' }) }, [])
  return [s, dispatch]
}
