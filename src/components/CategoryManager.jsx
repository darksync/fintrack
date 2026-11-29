import { useState } from 'react'

const inp = {
  background: 'rgba(255,255,255,0.06)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: 8,
  padding: '7px 10px',
  fontSize: 14,
  color: '#fff',
  outline: 'none',
  flex: 1,
}

export default function CategoryManager({ open, onClose, categories, onUpdate, onDelete }) {
  const [editingId, setEditingId] = useState(null)
  const [editName, setEditName] = useState('')
  const [editColor, setEditColor] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  if (!open) return null

  const startEdit = (cat) => {
    setEditingId(cat.id)
    setEditName(cat.name)
    setEditColor(cat.color)
    setError('')
  }

  const cancelEdit = () => {
    setEditingId(null)
    setError('')
  }

  const handleSave = async (id) => {
    if (!editName.trim()) { setError('Nome não pode ser vazio'); return }
    setSaving(true)
    try {
      await onUpdate(id, { name: editName.trim(), color: editColor })
      setEditingId(null)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    setSaving(true)
    try {
      await onDelete(id)
    } catch (e) {
      setError(e.message)
    } finally {
      setSaving(false)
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
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <h2 style={{ color: '#fff', fontSize: 16, fontWeight: 600 }}>Categorias</h2>
          <button onClick={onClose} style={{ color: 'rgba(255,255,255,0.4)', background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', lineHeight: 1 }}>×</button>
        </div>

        {error && (
          <p style={{ fontSize: 12, color: '#f87171', marginBottom: 12, background: 'rgba(248,113,113,0.1)', borderRadius: 8, padding: '8px 12px' }}>{error}</p>
        )}

        <div style={{ overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 6 }}>
          {categories.map(cat => (
            <div key={cat.id} style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 10, padding: '10px 12px', border: '1px solid rgba(255,255,255,0.07)' }}>
              {editingId === cat.id ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {/* Color picker disguised as a dot */}
                  <label style={{ position: 'relative', cursor: 'pointer', flexShrink: 0 }}>
                    <span style={{ display: 'block', width: 28, height: 28, borderRadius: '50%', background: editColor, border: '2px solid rgba(255,255,255,0.3)' }} />
                    <input
                      type="color" value={editColor}
                      onChange={e => setEditColor(e.target.value)}
                      style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }}
                    />
                  </label>
                  <input
                    autoFocus value={editName}
                    onChange={e => { setEditName(e.target.value); setError('') }}
                    onKeyDown={e => { if (e.key === 'Enter') handleSave(cat.id); if (e.key === 'Escape') cancelEdit() }}
                    style={inp}
                  />
                  <button
                    onClick={() => handleSave(cat.id)} disabled={saving}
                    style={{ background: '#7c5fe6', border: 'none', borderRadius: 7, padding: '7px 12px', color: '#fff', fontSize: 13, cursor: 'pointer', flexShrink: 0 }}
                  >✓</button>
                  <button
                    onClick={cancelEdit}
                    style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.3)', fontSize: 18, cursor: 'pointer', flexShrink: 0 }}
                  >×</button>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ width: 12, height: 12, borderRadius: '50%', background: cat.color, flexShrink: 0 }} />
                  <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.85)', flex: 1 }}>{cat.name}</span>
                  <button
                    onClick={() => startEdit(cat)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.2)', fontSize: 13, padding: '2px 4px', transition: 'color 0.15s' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#a78bfa'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.2)'}
                  >✎</button>
                  <button
                    onClick={() => handleDelete(cat.id)} disabled={saving}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.2)', fontSize: 16, padding: '2px 4px', transition: 'color 0.15s' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#f87171'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.2)'}
                  >×</button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
