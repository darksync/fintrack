import { buildInsight } from '../utils/insight'

export default function InsightPhrase({ income, expenses, currency = 'BRL' }) {
  const phrase = buildInsight(income, expenses, currency)
  return (
    <div style={{
      background: '#1e1b4b',
      border: '1px solid rgba(124,58,237,0.4)',
      borderRadius: '999px',
      padding: '0.4rem 1rem',
      fontSize: '0.75rem',
      color: 'rgba(255,255,255,0.85)',
      boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
      whiteSpace: 'nowrap',
    }}>
      {phrase}
    </div>
  )
}
