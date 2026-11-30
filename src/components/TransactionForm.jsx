import { useEffect, useState } from 'react'
import { CURRENCIES } from '../hooks/useCurrency'

const inp = {
  width: '100%',
  background: 'rgba(255,255,255,0.06)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: 10,
  padding: '10px 14px',
  fontSize: 14,
  color: '#fff',
  outline: 'none',
}

const lbl = {
  fontSize: 11,
  color: 'rgba(255,255,255,0.4)',
  display: 'block',
  marginBottom: 6,
  letterSpacing: '0.3px',
  textTransform: 'uppercase',
}

export default function TransactionForm({ open, onClose, categories, onAddTransaction, onUpdateTransaction, onAddCategory, currency = 'BRL', editingTx = null, defaultYear, defaultMonth }) {
  const getDefaultDate = () => {
    const now = new Date()
    const yr = defaultYear ?? now.getFullYear()
    const mo = defaultMonth ?? now.getMonth()
    if (yr === now.getFullYear() && mo === now.getMonth()) {
      return `${yr}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
    }
    return `${yr}-${String(mo + 1).padStart(2, '0')}-01`
  }
  const [type, setType] = useState('expense')
  const [amount, setAmount] = useState('')
  const [txCurrency, setTxCurrency] = useState(currency)
  const [categoryId, setCategoryId] = useState('')
  const [description, setDescription] = useState('')
  const [date, setDate] = useState(getDefaultDate)
  const [newCatName, setNewCatName] = useState('')
  const [showNewCat, setShowNewCat] = useState(false)
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

  const isEditing = !!editingTx

  useEffect(() => {
    if (open && editingTx) {
      setType(editingTx.type || 'expense')
      setAmount(String(editingTx.amount || ''))
      setTxCurrency(editingTx.currency || currency)
      setCategoryId(editingTx.categoryId || '')
      setDescription(editingTx.description || '')
      setDate(editingTx.date || getDefaultDate())
      setShowNewCat(false)
      setErrors({})
    } else if (open && !editingTx) {
      resetForm()
    }
  }, [open, editingTx])

  if (!open) return null

  const validate = () => {
    const e = {}
    if (!amount || Number(amount) <= 0) e.amount = 'Informe um valor válido'
    if (!categoryId && !showNewCat) e.category = 'Selecione uma categoria'
    if (showNewCat && !newCatName.trim()) e.category = 'Informe o nome da categoria'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSaving(true)
    try {
      let catId = categoryId
      if (showNewCat && newCatName.trim()) {
        const ref = await onAddCategory(newCatName.trim())
        catId = ref.id
      }
      const data = { type, amount: Number(amount), categoryId: catId, description, date, currency: txCurrency }
      if (isEditing) {
        await onUpdateTransaction(editingTx.id, data)
      } else {
        await onAddTransaction(data)
      }
      onClose()
      resetForm()
    } finally {
      setSaving(false)
    }
  }

  const resetForm = () => {
    setType('expense'); setAmount(''); setTxCurrency(currency); setCategoryId(''); setDescription('')
    setDate(getDefaultDate()); setNewCatName(''); setShowNewCat(false); setErrors({})
  }

  return (
    <div
      style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.6)', padding: '16px' }}
      onClick={onClose}
    >
      <div
        style={{ background: '#161625', borderRadius: 16, width: '100%', maxWidth: '28rem', padding: '24px' }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <h2 style={{ color: '#fff', fontSize: 16, fontWeight: 600 }}>{isEditing ? 'Editar transação' : 'Nova transação'}</h2>
          <button onClick={onClose} style={{ color: 'rgba(255,255,255,0.4)', background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', lineHeight: 1 }}>×</button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Type toggle */}
          <div style={{ display: 'flex', borderRadius: 10, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
            {['expense', 'income'].map(t => (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                style={{
                  flex: 1, padding: '10px 0', fontSize: 13, fontWeight: 500, border: 'none', cursor: 'pointer', transition: 'all 0.15s',
                  background: type === t ? (t === 'expense' ? 'rgba(248,113,113,0.15)' : 'rgba(52,211,153,0.15)') : 'transparent',
                  color: type === t ? (t === 'expense' ? '#f87171' : '#34d399') : 'rgba(255,255,255,0.35)',
                }}
              >
                {t === 'expense' ? 'Gasto' : 'Receita'}
              </button>
            ))}
          </div>

          {/* Amount + Currency */}
          <div>
            <label style={lbl}>Valor</label>
            <div style={{ display: 'flex', gap: 8 }}>
              <select
                value={txCurrency}
                onChange={e => setTxCurrency(e.target.value)}
                style={{ ...inp, width: 'auto', flexShrink: 0, paddingRight: 10 }}
              >
                {CURRENCIES.map(c => (
                  <option key={c.code} value={c.code} style={{ background: '#161625' }}>{c.code}</option>
                ))}
              </select>
              <input
                type="number" min="0.01" step="0.01" value={amount}
                onChange={e => { setAmount(e.target.value); setErrors(x => ({ ...x, amount: '' })) }}
                placeholder="0,00" style={{ ...inp, flex: 1 }}
              />
            </div>
            {errors.amount && <p style={{ fontSize: 12, color: '#f87171', marginTop: 4 }}>{errors.amount}</p>}
          </div>

          {/* Category */}
          <div>
            <label style={lbl}>Categoria</label>
            {!showNewCat ? (
              <select
                value={categoryId}
                onChange={e => {
                  if (e.target.value === '__new__') { setShowNewCat(true); setCategoryId('') }
                  else { setCategoryId(e.target.value); setErrors(x => ({ ...x, category: '' })) }
                }}
                style={{ ...inp, cursor: 'pointer' }}
              >
                <option value="" style={{ background: '#161625' }}>Selecionar...</option>
                {categories.map(c => <option key={c.id} value={c.id} style={{ background: '#161625' }}>{c.name}</option>)}
                <option value="__new__" style={{ background: '#161625' }}>+ Nova categoria</option>
              </select>
            ) : (
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  autoFocus value={newCatName}
                  onChange={e => { setNewCatName(e.target.value); setErrors(x => ({ ...x, category: '' })) }}
                  placeholder="Nome da categoria" style={{ ...inp, flex: 1 }}
                />
                <button type="button" onClick={() => setShowNewCat(false)} style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', background: 'none', border: 'none', cursor: 'pointer', padding: '0 8px' }}>Cancelar</button>
              </div>
            )}
            {errors.category && <p style={{ fontSize: 12, color: '#f87171', marginTop: 4 }}>{errors.category}</p>}
          </div>

          {/* Description */}
          <div>
            <label style={lbl}>Descrição (opcional)</label>
            <input value={description} onChange={e => setDescription(e.target.value)} placeholder="Ex: Almoço com amigos" style={inp} />
          </div>

          {/* Date */}
          <div>
            <label style={lbl}>Data</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} style={{ ...inp, colorScheme: 'dark' }} />
          </div>

          <button
            type="submit" disabled={saving}
            style={{ width: '100%', padding: '13px 0', background: '#7c5fe6', color: '#fff', border: 'none', borderRadius: 12, fontSize: 14, fontWeight: 600, cursor: 'pointer', marginTop: 4, opacity: saving ? 0.6 : 1 }}
          >
            {saving ? 'Salvando...' : isEditing ? 'Salvar' : 'Adicionar'}
          </button>
        </form>
      </div>
    </div>
  )
}
