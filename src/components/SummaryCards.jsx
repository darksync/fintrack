import { formatBRL } from '../utils/currency'

function Card({ label, value, color }) {
  return (
    <div className="bg-white/8 rounded-xl p-3 flex flex-col gap-1" style={{ background: 'rgba(255,255,255,0.08)' }}>
      <span className="text-xs text-white/60">{label}</span>
      <span className="text-lg font-semibold" style={{ color }}>{formatBRL(value)}</span>
    </div>
  )
}

export default function SummaryCards({ income, expenses, balance }) {
  return (
    <div className="grid grid-cols-3 gap-2.5">
      <Card label="Receitas" value={income} color="#4ade80" />
      <Card label="Gastos" value={expenses} color="#f87171" />
      <Card label="Saldo" value={balance} color="#60a5fa" />
    </div>
  )
}
