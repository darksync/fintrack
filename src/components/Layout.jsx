import { useAuth } from '../hooks/useAuth'

export default function Layout({ children }) {
  const { user, signOut } = useAuth()

  const initials = user?.displayName
    ? user.displayName.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()
    : '?'

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-[#1a1a2e] px-6 py-4 flex items-center justify-between">
        <span className="text-white text-xl font-bold tracking-tight">FinTrack</span>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white text-xs font-semibold">
            {initials}
          </div>
          <button
            onClick={signOut}
            className="text-white/60 hover:text-white text-xs transition-colors"
          >
            Sair
          </button>
        </div>
      </header>
      <main className="max-w-2xl mx-auto px-4 pb-24">
        {children}
      </main>
    </div>
  )
}
