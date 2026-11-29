import { useState } from 'react'

const inp = {
  background: 'rgba(255,255,255,0.06)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: 8,
  padding: '7px 10px',
  fontSize: 14,
  color: '#fff',
  outline: 'none',
  width: 110,
  textAlign: 'right',
}

export default function GoalManager({ open, onClose, categories, goals, onSave, onRemove }) {
  const [editing, setEditing] = useState({})

  if (!open) return null

  const getValue = (catId) => {
    if (editing[catId] !== undefined) return editing[catId]
    return goals[catId] ? String(goals[catId]) : ''
  }

  const handleChange = (catId, val) => {
    setEditing(e => ({ ...e, [catId]: val }))
  }

  const handleBlur = async (catId) => {
    const val = editing[catId]
    if (val === undefined) return
    if (val === '' || Number(val) <= 0) {
      await onRemove(catId)
    } else {
      await onSave(catId, val)
    }
  }

  return (
    <div
      style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.6)', padding: '16px' }}
      onClick={onClose}
    >
      <div
        style={{ background: '#161625', borderRadius: 16, width: '100%', maxWidth: '28rem', padding: '24px', maxHeight: '80vh', display: 'flex', flexDirection: 'column' }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
          <h2 style={{ color: '#fff', fontSize: 16, fontWeight: 600 }}>Metas mensais</h2>
          <button onClick={onClose} style={{ color: 'rgba(255,255,255,0.4)', background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', lineHeight: 1 }}>×</button>
        </div>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', marginBottom: 20 }}>
          Defina um limite de gasto mensal por categoria. Deixe em branco para remover a meta.
        </p>

        <div style={{ overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {categories.map(cat => (
            <div key={cat.id} style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(255,255,255,0.04)', borderRadius: 10, padding: '10px 14px', border: '1px solid rgba(255,255,255,0.07)' }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: cat.color, flexShrink: 0 }} />
              <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.85)', flex: 1 }}>{cat.name}</span>
              <input
                type="number" min="0" step="1"
                value={getValue(cat.id)}
                onChange={e => handleChange(cat.id, e.target.value)}
                onBlur={() => handleBlur(cat.id)}
                placeholder="Sem meta"
                style={inp}
              />
            </div>
          ))}
        </div>

        <button
          onClick={onClose}
          style={{ marginTop: 20, width: '100%', padding: '12px 0', background: '#7c5fe6', color: '#fff', border: 'none', borderRadius: 12, fontSize: 14, fontWeight: 600, cursor: 'pointer' }}
        >
          Fechar
        </button>
      </div>
    </div>
  )
}
