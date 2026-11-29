import { Cell, Pie, PieChart, Tooltip } from 'recharts'
import { formatBRL } from '../utils/currency'
import EmptyState from './EmptyState'

export default function DonutChart({ transactions, categories }) {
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
      <div className="bg-white rounded-2xl p-5 mt-4 shadow-sm">
        <h2 className="text-sm font-semibold text-gray-700 mb-2">Gastos por categoria</h2>
        <EmptyState message="Nenhum gasto registrado" />
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl p-5 mt-4 shadow-sm">
      <h2 className="text-sm font-semibold text-gray-700 mb-4">Gastos por categoria</h2>
      <div className="flex items-center gap-6">
        <PieChart width={120} height={120}>
          <Pie
            data={data}
            cx={55}
            cy={55}
            innerRadius={36}
            outerRadius={56}
            dataKey="value"
            strokeWidth={0}
          >
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip formatter={(v) => formatBRL(v)} />
        </PieChart>
        <div className="flex flex-col gap-2 flex-1">
          {data.map((entry, i) => (
            <div key={i} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: entry.color }} />
                <span className="text-xs text-gray-600">{entry.name}</span>
              </div>
              <span className="text-xs font-medium text-gray-800">{formatBRL(entry.value)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
