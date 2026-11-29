import { useAuth } from '../hooks/useAuth'

export default function Layout({ children, darkSection }) {
  const { user, signOut } = useAuth()

  const initials = user?.displayName
    ? user.displayName.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()
    : '?'

  return (
    <div style={{ minHeight: '100vh', background: '#f3f4f6', width: '100%' }}>
      <header style={{ background: '#1a1a2e', padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', boxSizing: 'border-box', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <span style={{ color: 'white', fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.025em' }}>FinTrack</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#7c3aed', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '0.75rem', fontWeight: 600 }}>
            {initials}
          </div>
          <button
            onClick={signOut}
            style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.75rem', background: 'none', border: 'none', cursor: 'pointer' }}
            onMouseOver={e => e.target.style.color = 'white'}
            onMouseOut={e => e.target.style.color = 'rgba(255,255,255,0.6)'}
          >
            Sair
          </button>
        </div>
      </header>

      {darkSection && (
        <div style={{ background: '#1a1a2e', paddingBottom: '1.5rem', width: '100%' }}>
          <div style={{ maxWidth: '42rem', margin: '0 auto', padding: '0 1rem', boxSizing: 'border-box' }}>
            {darkSection}
          </div>
        </div>
      )}

      <main style={{ maxWidth: '42rem', margin: '0 auto', padding: '0 1rem 6rem', boxSizing: 'border-box' }}>
        {children}
      </main>
    </div>
  )
}
