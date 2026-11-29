import { useAuth } from './hooks/useAuth'
import Login from './components/Login'
import Dashboard from './pages/Dashboard'

function FullScreenSpinner() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin" />
    </div>
  )
}

export default function App() {
  const { user, loading } = useAuth()

  if (loading) return <FullScreenSpinner />
  if (!user) return <Login />
  return <Dashboard />
}
