import { formatBRL } from '../utils/currency'
import EmptyState from './EmptyState'

function formatDate(iso) {
  if (!iso) return ''
  const [y, m, d] = iso.split('-')
  return `${d}/${m}/${y}`
}

export default function TransactionList({ transactions, categories }) {
  const catMap = Object.fromEntries(categories.map(c => [c.id, c]))

  if (transactions.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-5 mt-4 shadow-sm">
        <h2 className="text-sm font-semibold text-gray-700 mb-2">Transações</h2>
        <EmptyState message="Nenhuma transação neste mês" />
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl p-5 mt-4 shadow-sm">
      <h2 className="text-sm font-semibold text-gray-700 mb-3">Transações</h2>
      <div className="flex flex-col gap-2">
        {transactions.map(tx => {
          const cat = catMap[tx.categoryId]
          const isIncome = tx.type === 'income'
          return (
            <div key={tx.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-sm flex-shrink-0"
                  style={{ background: cat ? `${cat.color}22` : '#f3f4f6' }}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ background: cat?.color ?? (isIncome ? '#4ade80' : '#94a3b8') }}
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800 leading-tight">
                    {tx.description || cat?.name || (isIncome ? 'Receita' : 'Gasto')}
                  </p>
                  <p className="text-xs text-gray-400">
                    {cat?.name ?? '—'} · {formatDate(tx.date)}
                  </p>
                </div>
              </div>
              <span className={`text-sm font-semibold ${isIncome ? 'text-green-500' : 'text-red-400'}`}>
                {isIncome ? '+' : '−'}{formatBRL(tx.amount)}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
