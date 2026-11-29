import { formatAmount } from '../utils/currency'

export default function GoalsProgress({ transactions, categories, goals, currency, onOpenManager }) {
  const catMap = Object.fromEntries(categories.map(c => [c.id, c]))

  const spent = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.categoryId] = (acc[t.categoryId] || 0) + t.amount
      return acc
    }, {})

  const goalsWithCat = Object.entries(goals)
    .map(([catId, limit]) => ({
      cat: catMap[catId],
      catId,
      limit,
      spentAmt: spent[catId] || 0,
    }))
    .filter(g => g.cat)

  if (goalsWithCat.length === 0) {
    return (
      <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: 14, padding: '16px', marginTop: 12, border: '1px solid rgba(255,255,255,0.08)', textAlign: 'center' }}>
        <p style={{ fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: 10 }}>Metas mensais</p>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', marginBottom: 12 }}>Nenhuma meta definida</p>
        <button
          onClick={onOpenManager}
          style={{ fontSize: 12, color: '#a78bfa', background: 'rgba(167,139,250,0.1)', border: '1px solid rgba(167,139,250,0.2)', borderRadius: 8, padding: '6px 14px', cursor: 'pointer' }}
        >
          + Definir metas
        </button>
      </div>
    )
  }

  return (
    <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: 14, padding: '16px', marginTop: 12, border: '1px solid rgba(255,255,255,0.08)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <p style={{ fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Metas mensais</p>
        <button
          onClick={onOpenManager}
          style={{ fontSize: 11, color: '#a78bfa', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
        >
          Editar
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {goalsWithCat.map(({ cat, catId, limit, spentAmt }) => {
          const pct = Math.min((spentAmt / limit) * 100, 100)
          const over = spentAmt > limit
          const warn = pct >= 75 && !over

          const barColor = over ? '#f87171' : warn ? '#fbbf24' : '#34d399'
          const textColor = over ? '#f87171' : warn ? '#fbbf24' : 'rgba(255,255,255,0.5)'

          return (
            <div key={catId}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: cat.color, flexShrink: 0 }} />
                  <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)' }}>{cat.name}</span>
                  {over && <span style={{ fontSize: 10, background: 'rgba(248,113,113,0.15)', color: '#f87171', borderRadius: 999, padding: '1px 7px' }}>estourou</span>}
                </div>
                <span style={{ fontSize: 12, color: textColor }}>
                  {formatAmount(spentAmt, currency)} / {formatAmount(limit, currency)}
                </span>
              </div>
              <div style={{ height: 6, background: 'rgba(255,255,255,0.08)', borderRadius: 999, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${pct}%`, background: barColor, borderRadius: 999, transition: 'width 0.4s ease' }} />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
