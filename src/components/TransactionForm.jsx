import { useState } from 'react'

export default function TransactionForm({ open, onClose, categories, onAddTransaction, onAddCategory }) {
  const today = new Date().toISOString().slice(0, 10)
  const [type, setType] = useState('expense')
  const [amount, setAmount] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [description, setDescription] = useState('')
  const [date, setDate] = useState(today)
  const [newCatName, setNewCatName] = useState('')
  const [showNewCat, setShowNewCat] = useState(false)
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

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
      await onAddTransaction({ type, amount: Number(amount), categoryId: catId, description, date })
      onClose()
      resetForm()
    } finally {
      setSaving(false)
    }
  }

  const resetForm = () => {
    setType('expense'); setAmount(''); setCategoryId(''); setDescription('')
    setDate(today); setNewCatName(''); setShowNewCat(false); setErrors({})
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 px-4" onClick={onClose}>
      <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-semibold text-gray-800">Nova transação</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl leading-none">×</button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Type toggle */}
          <div className="flex rounded-xl overflow-hidden border border-gray-200">
            {['expense', 'income'].map(t => (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                className={`flex-1 py-2 text-sm font-medium transition-colors ${type === t
                  ? t === 'expense' ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-600'
                  : 'text-gray-400 hover:bg-gray-50'}`}
              >
                {t === 'expense' ? 'Gasto' : 'Receita'}
              </button>
            ))}
          </div>

          {/* Amount */}
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Valor (R$)</label>
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={e => { setAmount(e.target.value); setErrors(x => ({ ...x, amount: '' })) }}
              placeholder="0,00"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            {errors.amount && <p className="text-xs text-red-500 mt-1">{errors.amount}</p>}
          </div>

          {/* Category */}
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Categoria</label>
            {!showNewCat ? (
              <select
                value={categoryId}
                onChange={e => {
                  if (e.target.value === '__new__') { setShowNewCat(true); setCategoryId('') }
                  else { setCategoryId(e.target.value); setErrors(x => ({ ...x, category: '' })) }
                }}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
              >
                <option value="">Selecionar...</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                <option value="__new__">+ Nova categoria</option>
              </select>
            ) : (
              <div className="flex gap-2">
                <input
                  autoFocus
                  value={newCatName}
                  onChange={e => { setNewCatName(e.target.value); setErrors(x => ({ ...x, category: '' })) }}
                  placeholder="Nome da categoria"
                  className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
                <button type="button" onClick={() => setShowNewCat(false)} className="text-xs text-gray-400 hover:text-gray-600 px-2">Cancelar</button>
              </div>
            )}
            {errors.category && <p className="text-xs text-red-500 mt-1">{errors.category}</p>}
          </div>

          {/* Description */}
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Descrição (opcional)</label>
            <input
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Ex: Almoço com amigos"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          {/* Date */}
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Data</label>
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full py-3 bg-purple-600 text-white rounded-xl text-sm font-semibold hover:bg-purple-700 transition-colors disabled:opacity-50 mt-1"
          >
            {saving ? 'Salvando...' : 'Adicionar'}
          </button>
        </form>
      </div>
    </div>
  )
}
