import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  updateDoc,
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
    const q = query(col, where('monthKey', '==', key))
    const unsubscribe = onSnapshot(q, snap => {
      const docs = snap.docs.map(d => ({ id: d.id, ...d.data() }))
      docs.sort((a, b) => b.date.localeCompare(a.date))
      setTransactions(docs)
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
      currency: data.currency || 'BRL',
    })
  }

  const deleteTransaction = (id) => {
    const ref = doc(db, 'users', user.uid, 'transactions', id)
    return deleteDoc(ref)
  }

  const updateTransaction = (id, data) => {
    const ref = doc(db, 'users', user.uid, 'transactions', id)
    const date = data.date || new Date().toISOString().slice(0, 10)
    return updateDoc(ref, {
      ...data,
      date,
      monthKey: date.slice(0, 7),
      amount: Number(data.amount),
      currency: data.currency || 'BRL',
    })
  }

  return { transactions, addTransaction, deleteTransaction, updateTransaction, loading }
}
