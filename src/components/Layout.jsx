import { useEffect, useRef, useState } from 'react'
import { CURRENCIES } from '../hooks/useCurrency'
import { useAuth } from '../hooks/useAuth'

const CURRENCY_META = {
  BRL: { flag: '🇧🇷', symbol: 'R$', grad: ['#0a3d1a', '#2a2800'], border: '#1a6b2a', text: '#6ee87e' },
  USD: { flag: '🇺🇸', symbol: '$',  grad: ['#0a1a3d', '#3d0a0a'], border: '#1a3a8a', text: '#7eaaff' },
  EUR: { flag: '🇪🇺', symbol: '€',  grad: ['#050f3d', '#2a1f00'], border: '#1a2f8a', text: '#ffd966' },
  ARS: { flag: '🇦🇷', symbol: '$',  grad: ['#0a1f3d', '#1a3050'], border: '#2a5fa0', text: '#74ACDF' },
}

function CurrencyPill({ currency, onChange }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const meta = CURRENCY_META[currency] || CURRENCY_META.BRL

  useEffect(() => {
    const handler = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          background: `linear-gradient(135deg, ${meta.grad[0]}, ${meta.grad[1]})`,
          border: `1px solid ${meta.border}`,
          borderRadius: 20,
          padding: '5px 10px 5px 7px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: 5,
          color: meta.text,
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: '0.3px',
          transition: 'opacity 0.15s',
        }}
        onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
        onMouseLeave={e => e.currentTarget.style.opacity = '1'}
      >
        <span style={{ fontSize: 17, lineHeight: 1 }}>{meta.flag}</span>
        <span>{meta.symbol}</span>
        <span style={{ fontSize: 9, opacity: 0.5, marginLeft: 1 }}>▼</span>
      </button>

      {open && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 8px)', right: 0,
          background: '#13122a', border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 12, overflow: 'hidden', zIndex: 100,
          minWidth: 160, boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
        }}>
          {CURRENCIES.map(c => {
            const m = CURRENCY_META[c.code]
            const active = currency === c.code
            return (
              <button
                key={c.code}
                onClick={() => { onChange(c.code); setOpen(false) }}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                  padding: '9px 14px',
                  background: active ? `linear-gradient(135deg, ${m.grad[0]}, ${m.grad[1]})` : 'none',
                  border: 'none', borderBottom: '1px solid rgba(255,255,255,0.05)',
                  cursor: 'pointer', color: active ? m.text : 'rgba(255,255,255,0.7)', fontSize: 13,
                  textAlign: 'left', transition: 'background 0.1s',
                }}
                onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'rgba(255,255,255,0.06)' }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'none' }}
              >
                <span style={{ fontSize: 20 }}>{m.flag}</span>
                <span>{c.label}</span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default function Layout({ children, darkSection, currency, onCurrencyChange }) {
  const { user, signOut } = useAuth()

  const initials = user?.displayName
    ? user.displayName.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()
    : '?'

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f1a', width: '100%' }}>
      <header style={{
        background: '#0f0f1a',
        padding: '14px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        position: 'sticky',
        top: 0,
        zIndex: 10,
      }}>
        <span style={{ color: '#fff', fontSize: '1.1rem', fontWeight: 600, letterSpacing: '-0.3px' }}>
          Fin<span style={{ color: '#7c5fe6' }}>Track</span>
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <CurrencyPill currency={currency} onChange={onCurrencyChange} />
          <div style={{ width: 30, height: 30, borderRadius: '50%', background: '#7c5fe6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '11px', fontWeight: 600 }}>
            {initials}
          </div>
          <button
            onClick={signOut}
            style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px', background: 'none', border: 'none', cursor: 'pointer' }}
            onMouseOver={e => e.target.style.color = 'rgba(255,255,255,0.8)'}
            onMouseOut={e => e.target.style.color = 'rgba(255,255,255,0.4)'}
          >
            Sair
          </button>
        </div>
      </header>

      {darkSection && (
        <div style={{ background: 'linear-gradient(180deg, #13122a 0%, #0f0f1a 100%)', padding: '20px 20px 0' }}>
          <div style={{ maxWidth: '42rem', margin: '0 auto' }}>
            {darkSection}
          </div>
        </div>
      )}

      <main style={{ maxWidth: '42rem', margin: '0 auto', padding: '0 20px 6rem' }}>
        {children}
      </main>
    </div>
  )
}
