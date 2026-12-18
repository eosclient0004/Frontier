import { useMemo, useState } from 'react'
import Stage3D from './Stage'
import { CARDS, GEMS, GOLD, HERITAGE, MATCHES, VEHICLES } from './data'
import { cardRank, checkBuy, checkJoin, costLabel, countryInfo, fmt, money, portfolioPC, todayStr } from './store'

const timeAgo = (t) => {
  const d = Date.now() - t
  if (d < 36e5) return `${Math.max(1, Math.round(d / 6e4))}m ago`
  if (d < 864e5) return `${Math.round(d / 36e5)}h ago`
  return `${Math.round(d / 864e5)}d ago`
}

/* ---------------- WALLET ---------------- */
export function Wallet({ s, openSheet, go, openClaim }) {
  const { c, per } = countryInfo(s)
  const spec = useMemo(() => ({ type: 'hero', activeCard: s.activeCard }), [s.activeCard])
  const active = CARDS.find((x) => x.id === s.activeCard)
  const claimable = s.streak.last !== todayStr()
  return (
    <div className="screen">
      <Stage3D scene={spec} h={292} />
      <section className="panel bal">
        <div>
          <div className="k">PIXEL COINS</div>
          <div className="bal-num">{fmt(s.pc)}<span className="unit">PC</span></div>
          <div className="bal-sub">≈ {money(c, s.pc * per)} · 1 PC = 100 grain units</div>
        </div>
        <button className="btn ghost" onClick={() => openSheet({ kind: 'rates' })}>⇄ Rates</button>
      </section>
      <div className="stat-row">
        <div className="stat"><div className="k">FREE TICKETS</div><div className="v">{s.freeTickets}<small>{s.freeToday}/3 used</small></div></div>
        <div className="stat"><div className="k">STREAK</div><div className="v">{s.streak.days}<small>days</small></div></div>
        <div className="stat"><div className="k">ACTIVE CARD</div><div className="v sm">{active.name}</div></div>
      </div>
      <div className="actions">
        {claimable && <button className="btn gold pulse" onClick={openClaim}>Claim daily · +150 PC</button>}
        <button className="btn" onClick={() => openSheet({ kind: 'topup', cardId: s.activeCard })}>Top up card</button>
        <button className="btn ghost" onClick={() => go('cards')}>My cards</button>
        <button className="btn ghost" onClick={() => go('vault')}>Open vault</button>
      </div>
      <section className="panel">
        <div className="sec-h">ACTIVITY</div>
        {s.history.slice(0, 4).map((h, i) => (
          <div className="hist" key={h.t + i}>
            <span className="h-l">{h.label}</span>
            <span className="h-d">{h.delta}</span>
            <span className="h-t">{timeAgo(h.t)}</span>
          </div>
        ))}
      </section>
    </div>
  )
}

/* ---------------- CARDS ---------------- */
export function Cards({ s, dispatch, openSheet, notify }) {
  const [sel, setSel] = useState(s.activeCard)
  const def = CARDS.find((x) => x.id === sel)
  const st = s.cards[sel]
  const L = def.limits
  const spec = useMemo(() => ({ type: 'card', def }), [sel])
  return (
    <div className="screen">
      <Stage3D scene={spec} h={248} />
      <section className="panel">
        <div className="row-between">
          <div>
            <div className="name">{def.name}</div>
            <div className="sub">{def.tag} · {def.price === 0 ? 'Free' : `${fmt(def.price)} PC / mo`}</div>
          </div>
          <div className={`badge ${st.sub ? 'on' : 'off'}`}>{st.sub ? 'SUBSCRIBED' : 'OFF'}</div>
        </div>
        <div className="mini">Card balance <b>{fmt(st.balance)} PC</b>{s.activeCard === sel && <span className="dot-on"> · active</span>}</div>
        <div className="sec-h">PERKS</div>
        <ul className="list">{def.perks.map((p) => <li key={p}>{p}</li>)}</ul>
        <div className="sec-h">PURCHASE RIGHTS</div>
        <ul className="list">
          <li>Match entry: {isFinite(L.maxEntry) ? `≤ ${fmt(L.maxEntry)} PC` : 'unlimited'}</li>
          <li>Vehicles: {L.cars ? (isFinite(L.maxCar) ? `≤ ${fmt(L.maxCar)} PC` : 'unlimited') : 'locked'}</li>
          <li>Skis: {L.skis ? 'allowed' : 'locked'}</li>
          <li>Gold bullion payments: {L.gold ? 'allowed' : 'locked'}</li>
          <li>Free match tickets: {L.freePerDay} / day</li>
          {L.bonus > 0 && <li>Top-up bonus: +{L.bonus}%</li>}
          {L.monthly > 0 && <li>Monthly credit: +{fmt(L.monthly)} PC</li>}
        </ul>
        <div className="actions">
          {st.sub
            ? (s.activeCard === sel
              ? <button className="btn gold" disabled>Active card ✓</button>
              : <button className="btn" onClick={() => { dispatch({ type: 'activate', cardId: sel }); notify(`${def.name} set as active card`) }}>Make active</button>)
            : <button className="btn gold" onClick={() => {
              if (s.pc < def.price) notify('Not enough Pixel Coins to subscribe')
              else { dispatch({ type: 'subscribe', cardId: sel }); notify(`${def.name} subscribed — ${fmt(def.price)} PC / mo`) }
            }}>{def.price === 0 ? 'Activate' : `Subscribe — ${fmt(def.price)} PC / mo`}</button>}
          <button className="btn ghost" onClick={() => openSheet({ kind: 'topup', cardId: sel })}>Top up</button>
          {st.sub && s.activeCard !== sel && (
            <button className="btn ghost" onClick={() => { dispatch({ type: 'unsub', cardId: sel }); notify(`${def.name} cancelled`) }}>Cancel</button>
          )}
        </div>
      </section>
      <div className="strip">
        {CARDS.map((c2) => (
          <button key={c2.id} className={`chip-card ${sel === c2.id ? 'sel' : ''}`} onClick={() => setSel(c2.id)}>
            <span className="cc-swatch" style={{ background: `linear-gradient(135deg, ${c2.accent}, #101116)` }} />
            {c2.name}
          </button>
        ))}
      </div>
    </div>
  )
}

/* ---------------- VAULT ---------------- */
function vaultItems(s) {
  return [
    { id: 'pc', group: 0, name: 'Pixel Coin', count: s.pc, value: 1, scene: { type: 'coin', variant: 'pixel' }, dot: '#e7b545' },
    ...Object.entries(GOLD).map(([id, d]) => ({
      id, group: 1, name: d.name, count: s.gold[id] || 0, value: d.value,
      scene: d.kind === 'coin' ? { type: 'coin', variant: id.replace('azer-20g', 'azer') } : { type: 'bar', def: d },
      dot: '#f0bf52',
    })),
    ...Object.entries(GEMS).map(([id, d]) => ({ id, group: 2, name: d.name, count: s.gems[id] || 0, value: d.value, scene: { type: 'gem', id }, dot: d.color })),
    ...Object.entries(HERITAGE).map(([id, d]) => ({
      id, group: 3, name: d.name, count: s.heritage[id] || 0, value: d.value,
      scene: id === 'hex' ? { type: 'hex' } : { type: 'coin', variant: id },
      dot: '#c8973b',
    })),
  ]
}
const GROUPS = ['Coins', 'Gold mints', 'Gemstones', 'Heritage']

export function Vault({ s }) {
  const items = useMemo(() => vaultItems(s), [s])
  const [grp, setGrp] = useState(1)
  const [selId, setSelId] = useState('aurex-20g')
  const item = items.find((i) => i.id === selId) || items.find((i) => i.group === grp) || items[0]
  const spec = useMemo(() => item.scene, [item])
  const { c, per } = countryInfo(s)
  const total = portfolioPC(s)
  const pickGroup = (n) => { setGrp(n); const first = items.find((i) => i.group === n); if (first) setSelId(first.id) }
  return (
    <div className="screen">
      <Stage3D scene={spec} h={252} />
      <section className="panel">
        <div className="row-between">
          <div>
            <div className="name">{item.name}</div>
            <div className="sub">{item.id === 'pc' ? 'Base currency · 1 PC = 100 grain units' : `Fixed price · not tradeable`}</div>
          </div>
          <div className="vault-count">{fmt(item.count)}</div>
        </div>
        <div className="mini">
          1 unit = <b>{fmt(item.value)} PC</b> · total = <b>{fmt(item.count * item.value)} PC</b>
        </div>
      </section>
      <div className="grp-tabs">
        {GROUPS.map((gname, i) => (
          <button key={gname} className={`chip ${grp === i ? 'sel' : ''}`} onClick={() => pickGroup(i)}>{gname}</button>
        ))}
      </div>
      <div className="v-chips">
        {items.filter((i) => i.group === grp).map((i) => (
          <button key={i.id} className={`v-chip ${selId === i.id ? 'sel' : ''}`} onClick={() => setSelId(i.id)}>
            <span className="g-dot" style={{ background: i.dot }} />{i.name}
            <span className="vc-count">{fmt(i.count)}</span>
            <span className="vc-val">= {fmt(i.value)} PC each</span>
          </button>
        ))}
      </div>
      <section className="panel vault-total">
        <div className="k">TOTAL PORTFOLIO</div>
        <div className="bal-num" style={{ fontSize: 26 }}>{fmt(total)}<span className="unit">PC</span></div>
        <div className="bal-sub">≈ {money(c, total * per)} at your local retail anchor</div>
      </section>
    </div>
  )
}

/* ---------------- GARAGE ---------------- */
export function Garage({ s, openSheet }) {
  const [sel, setSel] = useState('circuit')
  const v = VEHICLES.find((x) => x.id === sel)
  const spec = useMemo(() => ({ type: 'vehicle', v }), [sel])
  const owned = !!s.vehicles[sel]
  return (
    <div className="screen">
      <Stage3D scene={spec} h={296} />
      <section className="panel">
        <div className="row-between">
          <div>
            <div className="name">{v.name}</div>
            <div className="sub">{v.class} class · prices mix multiple currencies</div>
          </div>
          <div className={`badge ${owned ? 'on' : 'off'}`}>{owned ? 'OWNED' : 'FOR SALE'}</div>
        </div>
        <div className="stat-row">
          <div className="stat"><div className="k">TOP SPEED</div><div className="v">{v.stats.top}<small>km/h</small></div></div>
          <div className="stat"><div className="k">0–100</div><div className="v">{v.stats.acc}<small>s</small></div></div>
          <div className="stat"><div className="k">ASKS</div><div className="v xs">{costLabel(v.price)}</div></div>
        </div>
        {!owned && <button className="btn gold" onClick={() => openSheet({ kind: 'buy', id: sel })}>Buy {v.name}</button>}
      </section>
      <div className="grid2">
        {VEHICLES.map((x) => (
          <button key={x.id} className={`v-card ${sel === x.id ? 'sel' : ''}`} onClick={() => setSel(x.id)}>
            {s.vehicles[x.id] && <em>OWNED</em>}
            <span className="v-sw" style={{ background: x.color }} />
            {x.name}
            <small>{x.class} · {costLabel(x.price)}</small>
          </button>
        ))}
      </div>
    </div>
  )
}

/* ---------------- MATCHES ---------------- */
export function Matches({ s, openSheet }) {
  const spec = useMemo(() => ({ type: 'trophy' }), [])
  const rank = cardRank(s.activeCard)
  return (
    <div className="screen">
      <Stage3D scene={spec} h={212} />
      <div className="stat-row">
        <div className="stat"><div className="k">FREE TICKETS</div><div className="v">{s.freeTickets}</div></div>
        <div className="stat"><div className="k">CLAIMED TODAY</div><div className="v">{s.freeToday}<small>/ 3</small></div></div>
        <div className="stat"><div className="k">JOINED</div><div className="v">{Object.keys(s.joined).length}<small>/{MATCHES.length}</small></div></div>
      </div>
      <div className="m-list">
        {MATCHES.map((m) => {
          const locked = rank < m.min
          const chk = checkJoin(s, m)
          const free = !locked && chk.free
          return (
            <div className="m-card" key={m.id}>
              <div>
                <div className="name">{m.name}{m.ski && <em className="ski-tag">SKIS</em>}</div>
                <div className="sub">Prize {fmt(m.prize)} PC{m.min > 0 && ` · requires ${CARDS[m.min].name}`}</div>
              </div>
              <div className="m-r">
                <div className="entry">{free ? <span className="free">FREE</span> : costLabel(m.entry)}</div>
                {s.joined[m.id]
                  ? <span className="badge on">JOINED</span>
                  : locked
                    ? <span className="badge off">LOCKED</span>
                    : <button className="btn sm" onClick={() => openSheet({ kind: 'join', id: m.id })}>{free ? 'Use ticket' : 'Join'}</button>}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
