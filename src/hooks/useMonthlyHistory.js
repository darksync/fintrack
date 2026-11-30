import { collection, onSnapshot, query, where } from 'firebase/firestore'
import { useEffect, useState } from 'react'
import { db } from '../firebase'
import { useAuth } from './useAuth'
import { calcSummary } from '../utils/summary'

export function useMonthlyHistory(year, month, count = 6) {
  const { user } = useAuth()
  const [history, setHistory] = useState([])

  useEffect(() => {
    if (!user) return

    const months = []
    for (let i = count - 1; i >= 0; i--) {
      let y = year
      let m = month - i
      while (m < 0) { m += 12; y-- }
      const label = new Date(y, m, 1).toLocaleDateString('pt-BR', { month: 'short' })
      months.push({ year: y, month: m, key: `${y}-${String(m + 1).padStart(2, '0')}`, label })
    }

    const data = {}
    const unsubs = months.map(({ key, label }) => {
      const col = collection(db, 'users', user.uid, 'transactions')
      const q = query(col, where('monthKey', '==', key))
      return onSnapshot(q, snap => {
        const txs = snap.docs.map(d => ({ id: d.id, ...d.data() }))
        const { income, expenses } = calcSummary(txs)
        data[key] = { income, expenses, label }
        setHistory(months.map(m => ({
          label: data[m.key]?.label ?? m.label,
          income: data[m.key]?.income ?? 0,
          expenses: data[m.key]?.expenses ?? 0,
        })))
      })
    })

    return () => unsubs.forEach(u => u())
  }, [user, year, month, count])

  return history
}
