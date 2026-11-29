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

function formatDate(iso) {
  if (!iso) return ''
  const [y, m, d] = iso.split('-')
  return `${d}/${m}/${y}`
}

export default function TransactionList({ transactions, categories, currency = 'BRL', onDelete, onEdit }) {
  const catMap = Object.fromEntries(categories.map(c => [c.id, c]))

  if (transactions.length === 0) {
    return (
      <div style={section}>
        <p style={title}>Transações</p>
        <EmptyState message="Nenhuma transação neste mês" />
      </div>
    )
  }

  return (
    <div style={section}>
      <p style={title}>Transações</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {transactions.map(tx => {
          const cat = catMap[tx.categoryId]
          const isIncome = tx.type === 'income'
          return (
            <div key={tx.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: cat ? `${cat.color}22` : 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <span style={{ width: 10, height: 10, borderRadius: '50%', background: cat?.color ?? (isIncome ? '#34d399' : '#94a3b8') }} />
                </div>
                <div>
                  <p style={{ fontSize: 14, fontWeight: 500, color: 'rgba(255,255,255,0.9)', lineHeight: 1.3 }}>
                    {tx.description || cat?.name || (isIncome ? 'Receita' : 'Gasto')}
                  </p>
                  <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>
                    {cat?.name ?? '—'} · {formatDate(tx.date)}
                  </p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: isIncome ? '#34d399' : '#f87171' }}>
                  {isIncome ? '+' : '−'}{formatAmount(tx.amount, tx.currency || currency)}
                </span>
                {onEdit && (
                  <button
                    onClick={() => onEdit(tx)}
                    title="Editar"
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.2)', fontSize: 13, lineHeight: 1, padding: '2px 4px', borderRadius: 4, transition: 'color 0.15s' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#a78bfa'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.2)'}
                  >
                    ✎
                  </button>
                )}
                {onDelete && (
                  <button
                    onClick={() => onDelete(tx.id)}
                    title="Remover"
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.2)', fontSize: 16, lineHeight: 1, padding: '2px 4px', borderRadius: 4, transition: 'color 0.15s' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#f87171'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.2)'}
                  >
                    ×
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
