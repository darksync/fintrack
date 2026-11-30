import { useState } from 'react'
import { generateInsights } from '../utils/financialInsights'

const COLORS = {
  danger:  { bg: 'rgba(248,113,113,0.08)', border: 'rgba(248,113,113,0.25)', title: '#f87171' },
  warning: { bg: 'rgba(251,191,36,0.08)',  border: 'rgba(251,191,36,0.25)',  title: '#fbbf24' },
  success: { bg: 'rgba(52,211,153,0.08)',  border: 'rgba(52,211,153,0.25)',  title: '#34d399' },
  tip:     { bg: 'rgba(167,139,250,0.08)', border: 'rgba(167,139,250,0.25)', title: '#a78bfa' },
  neutral: { bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.08)', title: 'rgba(255,255,255,0.6)' },
}

export default function AIInsights({ income, expenses, transactions, categories, currency, prevExpenses }) {
  const [open, setOpen] = useState(false)

  const insights = generateInsights({ income, expenses, transactions, categories, currency, prevExpenses })

  return (
    <div style={{ marginTop: 12 }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: 'rgba(167,139,250,0.08)', border: '1px solid rgba(167,139,250,0.2)',
          borderRadius: open ? '14px 14px 0 0' : 14, padding: '12px 16px', cursor: 'pointer', transition: 'border-radius 0.2s',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 16 }}>🤖</span>
          <span style={{ fontSize: 13, fontWeight: 600, color: '#a78bfa' }}>Análise do mês</span>
          <span style={{ fontSize: 11, background: 'rgba(167,139,250,0.2)', color: '#a78bfa', borderRadius: 999, padding: '2px 8px' }}>
            {insights.length} {insights.length === 1 ? 'insight' : 'insights'}
          </span>
        </div>
        <span style={{ color: '#a78bfa', fontSize: 12, transition: 'transform 0.2s', display: 'inline-block', transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}>▼</span>
      </button>

      {open && (
        <div style={{ border: '1px solid rgba(167,139,250,0.2)', borderTop: 'none', borderRadius: '0 0 14px 14px', overflow: 'hidden' }}>
          {insights.map((ins, i) => {
            const c = COLORS[ins.type] || COLORS.neutral
            return (
              <div
                key={i}
                style={{
                  background: c.bg, borderTop: i === 0 ? 'none' : `1px solid rgba(255,255,255,0.05)`,
                  padding: '14px 16px', display: 'flex', gap: 12, alignItems: 'flex-start',
                }}
              >
                <span style={{ fontSize: 20, flexShrink: 0, marginTop: 1 }}>{ins.icon}</span>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: c.title, marginBottom: 4 }}>{ins.title}</p>
                  <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', lineHeight: 1.5 }}>{ins.message}</p>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
