import { formatAmount } from '../utils/currency'

function Card({ label, value, color, currency }) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.05)',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: 12,
      padding: '12px 14px',
    }}>
      <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4, letterSpacing: '0.3px', textTransform: 'uppercase' }}>
        {label}
      </span>
      <span style={{ fontSize: 18, fontWeight: 600, color }}>{formatAmount(value, currency)}</span>
    </div>
  )
}

export default function SummaryCards({ income, expenses, balance, currency }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 20 }}>
      <Card label="Receitas" value={income} color="#34d399" currency={currency} />
      <Card label="Gastos" value={expenses} color="#f87171" currency={currency} />
      <Card label="Saldo" value={balance} color="#60a5fa" currency={currency} />
    </div>
  )
}
