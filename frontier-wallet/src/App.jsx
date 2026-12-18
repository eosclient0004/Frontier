import { useEffect, useState } from 'react'
import { Wallet, Cards, Vault, Garage, Matches } from './screens'
import { CARDS, COUNTRIES, GEMS, GEM_ORDER, GOLD, IMG, MATCHES, VEHICLES } from './data'
import { checkBuy, checkJoin, countryInfo, fmt, money, todayStr, useWallet, yesterdayStr } from './store'

/* ---------- tiny icons ---------- */
const Ic = ({ d, vb = '0 0 24 24' }) => (
  <svg viewBox={vb} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{d}</svg>
)
const ICONS = {
  wallet: <Ic d={<><rect x="3" y="6" width="18" height="13" rx="3" /><path d="M3 10h18" /><circle cx="16.5" cy="14.5" r="1" fill="currentColor" stroke="none" /></>} />,
  cards: <Ic d={<><rect x="3" y="8" width="14" height="10" rx="2.5" /><path d="M9 5h10a2 2 0 0 1 2 2v10" /></>} />,
  gem: <Ic d={<><path d="M7 4h10l4 5-9 11L3 9z" /><path d="M3 9h18" /><path d="M12 20 8.5 9l2-5" /><path d="m12 20 3.5-11-2-5" /></>} />,
  car: <Ic d={<><path d="M4 15v-3l2-5h12l2 5v3" /><path d="M2 15h20" /><circle cx="7" cy="17.5" r="1.8" /><circle cx="17" cy="17.5" r="1.8" /></>} />,
  trophy: <Ic d={<><path d="M8 4h8v6a4 4 0 0 1-8 0z" /><path d="M8 5H4.5a3.5 3.5 0 0 0 3.6 3.5" /><path d="M16 5h3.5a3.5 3.5 0 0 1-3.6 3.5" /><path d="M12 14v3" /><path d="M8 20h8" /><path d="M9.5 17h5" /></>} />,
}

/* ---------- bottom sheet ---------- */
function Sheet({ title, onClose, children, tall }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className={`sheet ${tall ? 'tall' : ''}`} onClick={(e) => e.stopPropagation()}>
        <div className="sh-head"><span>{title}</span><button onClick={onClose}>✕</button></div>
        <div className="sh-body">{children}</div>
      </div>
    </div>
  )
}

/* ---------- top up ---------- */
function TopUpSheet({ s, dispatch, cardId, close, notify }) {
  const [cid, setCid] = useState(cardId || s.activeCard)
  const [amt, setAmt] = useState(500)
  const [src, setSrc] = useState('wallet')
  const def = CARDS.find((c) => c.id === cid)
  const bal = s.cards[cid]
  const { c, per } = countryInfo(s)
  const total = bal.sub ? amt : def.price + amt
  const bonus = Math.round((amt * def.limits.bonus) / 100)
  const ok = src === 'wallet' ? s.pc >= total : true
  return (
    <Sheet title="Top up card" onClose={close}>
      <div className="field">
        <label>CARD</label>
        <div className="select-row">
          {CARDS.map((cd) => (
            <button key={cd.id} className={`mini-btn ${cid === cd.id ? 'sel' : ''}`} onClick={() => setCid(cd.id)}>
              {cd.name}{!s.cards[cd.id].sub && ` (+${fmt(cd.price)})`}
            </button>
          ))}
        </div>
      </div>
      <div className="field">
        <label>AMOUNT (PC)</label>
        <div className="chips">
          {[100, 500, 1000, 2500, 5000].map((n) => (
            <button key={n} className={`chip ${amt === n ? 'sel' : ''}`} onClick={() => setAmt(n)}>{fmt(n)}</button>
          ))}
          <input className="inp" type="number" min="0" value={amt} onChange={(e) => setAmt(Math.max(0, +e.target.value || 0))} />
        </div>
      </div>
      <div className="field">
        <label>FUND FROM</label>
        <div className="chips">
          <button className={`chip ${src === 'wallet' ? 'sel' : ''}`} onClick={() => setSrc('wallet')}>Wallet · {fmt(s.pc)} PC</button>
          <button className={`chip ${src === 'local' ? 'sel' : ''}`} onClick={() => setSrc('local')}>Local pay · {money(c, total * per)}</button>
        </div>
        {src === 'local' && <div className="hint">Simulated charge at 1 PC ≈ {money(c, per)} — retail grain anchor, {c.name}.</div>}
      </div>
      <div className="sum-line">
        {!bal.sub && <>Subscribe {def.name} · {fmt(def.price)} PC</>}
        {!bal.sub && ' + '}Top-up {fmt(amt)} PC{bonus > 0 && <> + bonus {fmt(bonus)} PC</>}
      </div>
      <button className="btn gold" disabled={!ok} onClick={() => {
        dispatch({ type: 'topup', cardId: cid, amount: amt, source: src })
        notify(`+${fmt(amt + bonus)} PC to ${def.name}`)
        close()
      }}>Confirm top-up</button>
      {src === 'wallet' && !ok && <div className="hint err">Not enough wallet PC for {fmt(total)} PC total.</div>}
    </Sheet>
  )
}

/* ---------- rates ---------- */
function RatesSheet({ s, dispatch, close }) {
  return (
    <Sheet title="International rates" onClose={close} tall>
      <div className="hint">
        1 Pixel Coin = 100 grain units, retail-priced per country. Anchor: SA white maize spot ≈ R3,735/t (SAFEX, Nov 2026) ·
        world benchmark $210/t (IMF, Nov 2026). Retail-adjusted · 18 Dec 2026.
      </div>
      <div className="rate-list">
        {COUNTRIES.map((c) => (
          <button key={c.code} className={`rate-row ${s.country === c.code ? 'sel' : ''}`} onClick={() => dispatch({ type: 'country', code: c.code })}>
            <span className="flag">{c.flag}</span>
            <span className="r-name">{c.name}</span>
            <span className="r-val">1 PC ≈ {money(c, c.ear * 100)}</span>
            {s.country === c.code && <span className="r-dot">●</span>}
          </button>
        ))}
      </div>
    </Sheet>
  )
}

/* ---------- confirm buy / join ---------- */
function ConfirmSheet({ kind, id, s, dispatch, close, notify, go }) {
  const v = kind === 'buy' ? VEHICLES.find((x) => x.id === id) : null
  const m = kind === 'join' ? MATCHES.find((x) => x.id === id) : null
  const cost = kind === 'buy' ? v.price : m.entry
  const chk = kind === 'buy' ? checkBuy(s, v) : checkJoin(s, m)
  const bal = s.cards[s.activeCard]
  const cardName = CARDS.find((c) => c.id === s.activeCard).name
  return (
    <Sheet title={kind === 'buy' ? `Buy ${v.name}` : `Join ${m.name}`} onClose={close}>
      <div className="hint">Charges {cardName} balance first, then wallet PC.</div>
      <ul className="list paylist">
        {Object.entries(cost).map(([k, n]) => {
          const have = k === 'pc' ? s.pc + (bal.sub ? bal.balance : 0)
            : GEMS[k] ? (s.gems[k] || 0) : (s.gold[k] || 0)
          const unit = k === 'pc' ? 'PC' : GEMS[k] ? GEMS[k].name : GOLD[k].name
          return (
            <li key={k} className={have >= n ? '' : 'short'}>
              {n} × {unit} <span>you have {fmt(have)}</span>
            </li>
          )
        })}
      </ul>
      {kind === 'join' && chk.free && <div className="hint ok">Uses 1 free ticket — no PC charged.</div>}
      {!chk.ok && <div className="hint err">{chk.reason}</div>}
      <div className="actions">
        {!chk.ok && chk.upgrade && <button className="btn ghost" onClick={() => { close(); go('cards') }}>Upgrade card</button>}
        <button className="btn gold" disabled={!chk.ok} onClick={() => {
          dispatch({ type: kind === 'buy' ? 'buy' : 'join', id })
          notify(kind === 'buy' ? `${v.name} added to your garage` : `Joined ${m.name}`)
          close()
        }}>{kind === 'buy' ? 'Confirm purchase' : 'Confirm entry'}</button>
      </div>
    </Sheet>
  )
}

/* ---------- daily claim ---------- */
function ClaimModal({ s, dispatch, close, notify }) {
  const d = s.streak.last === yesterdayStr() ? s.streak.days + 1 : 1
  const gem = GEMS[GEM_ORDER[(d - 1) % 7]]
  const ticket = s.freeToday < 3
  return (
    <div className="overlay center">
      <div className="panel claim">
        <div className="k">DAILY CLAIM · DAY {d}</div>
        <div className="claim-list">
          <div>+150 PC</div>
          <div>+1 {gem.name}</div>
          <div>{ticket ? '+1 free match ticket' : '+250 PC (3-ticket cap reached)'}</div>
          {d % 7 === 0 && <div className="gold-line">+2 Amber · +1,000 PC · week bonus</div>}
        </div>
        <button className="btn gold pulse" onClick={() => { dispatch({ type: 'claim' }); notify('Claimed — welcome back'); close() }}>
          Claim reward
        </button>
        <button className="btn ghost skip" onClick={close}>Later</button>
      </div>
    </div>
  )
}

/* ---------- onboarding ---------- */
function Onboarding({ done }) {
  const [i, setI] = useState(0)
  const slides = [
    { img: IMG.walletui, t: 'A proper wallet', d: 'Cards, vault and matches in one standalone app. Drag any 3D scene to explore it.' },
    { img: IMG.barcard, t: 'Bullion-grade cards', d: 'Subscription cards — monthly perks, top-ups and clear purchase rights on every card.' },
    { img: IMG.dynasty, t: 'Anchored to real value', d: '1 Pixel Coin = 100 grain units, converted to your country at today’s retail price.' },
  ]
  const sl = slides[i]
  return (
    <div className="ob">
      <img src={sl.img} alt="" />
      <div className="ob-text">
        <div className="ob-title">{sl.t}</div>
        <div className="ob-sub">{sl.d}</div>
        <div className="ob-dots">
          {slides.map((_, j) => <span key={j} className={`ob-dot ${j === i ? 'on' : ''}`} />)}
        </div>
        <div className="ob-nav">
          <button className="btn ghost" onClick={done}>Skip</button>
          <button className="btn gold" onClick={() => (i < 2 ? setI(i + 1) : done())}>{i < 2 ? 'Next' : 'Enter wallet'}</button>
        </div>
      </div>
    </div>
  )
}

/* ---------- app ---------- */
const TABS = [
  { id: 'wallet', label: 'Wallet', icon: ICONS.wallet },
  { id: 'cards', label: 'Cards', icon: ICONS.cards },
  { id: 'vault', label: 'Vault', icon: ICONS.gem },
  { id: 'garage', label: 'Garage', icon: ICONS.car },
  { id: 'matches', label: 'Matches', icon: ICONS.trophy },
]

export default function App() {
  const [s, dispatch] = useWallet()
  const [tab, setTab] = useState('wallet')
  const [sheet, setSheet] = useState(null)
  const [toast, setToast] = useState('')
  const [claimOpen, setClaimOpen] = useState(false)
  const notify = (m) => {
    setToast(m)
    clearTimeout(notify.t)
    notify.t = setTimeout(() => setToast(''), 2400)
  }
  const claimable = s.streak.last !== todayStr()
  useEffect(() => { if (claimable) setClaimOpen(true) }, [claimable])

  if (!s.onboarded) return <Onboarding done={() => dispatch({ type: 'onboarded' })} />

  return (
    <div className="app">
      <div className="frame">
        <header className="topbar">
          <div className="brand"><span className="dot" />FRONTIER</div>
          <div className="topbar-sub">WEALTH VAULT · TEST</div>
        </header>
        <main className="main">
          {tab === 'wallet' && <Wallet s={s} openSheet={setSheet} go={setTab} openClaim={() => setClaimOpen(true)} />}
          {tab === 'cards' && <Cards s={s} dispatch={dispatch} openSheet={setSheet} notify={notify} />}
          {tab === 'vault' && <Vault s={s} />}
          {tab === 'garage' && <Garage s={s} openSheet={setSheet} />}
          {tab === 'matches' && <Matches s={s} openSheet={setSheet} />}
        </main>
        <nav className="tabs">
          {TABS.map((t) => (
            <button key={t.id} className={`tab ${tab === t.id ? 'on' : ''}`} onClick={() => setTab(t.id)}>
              {t.icon}
              <span>{t.label}</span>
            </button>
          ))}
        </nav>
      </div>
      {sheet?.kind === 'topup' && <TopUpSheet s={s} dispatch={dispatch} cardId={sheet.cardId} close={() => setSheet(null)} notify={notify} />}
      {sheet?.kind === 'rates' && <RatesSheet s={s} dispatch={dispatch} close={() => setSheet(null)} />}
      {sheet?.kind === 'buy' && <ConfirmSheet kind="buy" id={sheet.id} s={s} dispatch={dispatch} close={() => setSheet(null)} notify={notify} go={setTab} />}
      {sheet?.kind === 'join' && <ConfirmSheet kind="join" id={sheet.id} s={s} dispatch={dispatch} close={() => setSheet(null)} notify={notify} go={setTab} />}
      {claimOpen && <ClaimModal s={s} dispatch={dispatch} close={() => setClaimOpen(false)} notify={notify} />}
      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}
