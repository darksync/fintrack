import {
  addDoc,
  collection,
  onSnapshot,
  orderBy,
  query,
  where,
} from 'firebase/firestore'
import { useEffect, useState } from 'react'
import { db } from '../firebase'
import { monthKey } from '../utils/dates'
import { useAuth } from './useAuth'

export function useTransactions(year, month) {
  const { user } = useAuth()
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)

  const key = monthKey(new Date(year, month, 1))

  useEffect(() => {
    if (!user) return
    const col = collection(db, 'users', user.uid, 'transactions')
    const q = query(
      col,
      where('monthKey', '==', key),
      orderBy('date', 'desc')
    )
    const unsubscribe = onSnapshot(q, snap => {
      setTransactions(snap.docs.map(d => ({ id: d.id, ...d.data() })))
      setLoading(false)
    })
    return unsubscribe
  }, [user, key])

  const addTransaction = (data) => {
    const col = collection(db, 'users', user.uid, 'transactions')
    const date = data.date || new Date().toISOString().slice(0, 10)
    return addDoc(col, {
      ...data,
      date,
      monthKey: date.slice(0, 7),
      amount: Number(data.amount),
    })
  }

  return { transactions, addTransaction, loading }
}
