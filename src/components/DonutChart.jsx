import { Cell, Pie, PieChart, Tooltip } from 'recharts'
import { formatAmount } from '../utils/currency'
import EmptyState from './EmptyState'

const section = {
  background: 'rgba(255,255,255,0.05)',
  borderRadius: 14,
  padding: '16px',
  marginTop: 12,
  border: '1px solid rgba(255,255,255,0.08)',
}

const title = {
  fontSize: 11,
  fontWeight: 600,
  color: 'rgba(255,255,255,0.35)',
  letterSpacing: '0.5px',
  textTransform: 'uppercase',
  marginBottom: 12,
}

export default function DonutChart({ transactions, categories, currency = 'BRL' }) {
  const catMap = Object.fromEntries(categories.map(c => [c.id, c]))

  const grouped = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.categoryId] = (acc[t.categoryId] || 0) + t.amount
      return acc
    }, {})

  const data = Object.entries(grouped).map(([id, value]) => ({
    name: catMap[id]?.name ?? 'Sem categoria',
    value,
    color: catMap[id]?.color ?? '#94a3b8',
  }))

  if (data.length === 0) {
    return (
      <div style={section}>
        <p style={title}>Gastos por categoria</p>
        <EmptyState message="Nenhum gasto registrado" />
      </div>
    )
  }

  return (
    <div style={section}>
      <p style={title}>Gastos por categoria</p>
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        <PieChart width={120} height={120}>
          <Pie data={data} cx={55} cy={55} innerRadius={36} outerRadius={56} dataKey="value" strokeWidth={0}>
            {data.map((entry, i) => <Cell key={i} fill={entry.color} />)}
          </Pie>
          <Tooltip formatter={(v) => formatAmount(v, currency)} />
        </PieChart>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
          {data.map((entry, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: entry.color, flexShrink: 0 }} />
                <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>{entry.name}</span>
              </div>
              <span style={{ fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,0.9)' }}>{formatAmount(entry.value, currency)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
