import { CURRENCIES } from '../hooks/useCurrency'
import { useAuth } from '../hooks/useAuth'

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
          <select
            value={currency}
            onChange={e => onCurrencyChange(e.target.value)}
            style={{
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 8,
              color: 'rgba(255,255,255,0.8)',
              fontSize: 12,
              padding: '4px 8px',
              cursor: 'pointer',
              outline: 'none',
            }}
          >
            {CURRENCIES.map(c => (
              <option key={c.code} value={c.code} style={{ background: '#1a1a2e' }}>{c.label}</option>
            ))}
          </select>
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
