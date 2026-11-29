import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  query,
  updateDoc,
  where,
} from 'firebase/firestore'
import { useEffect, useState } from 'react'
import { db } from '../firebase'
import { useAuth } from './useAuth'

const DEFAULT_CATEGORIES = [
  { name: 'Moradia', color: '#7c3aed' },
  { name: 'Alimentação', color: '#f87171' },
  { name: 'Transporte', color: '#60a5fa' },
  { name: 'Saúde', color: '#4ade80' },
  { name: 'Lazer', color: '#f59e0b' },
  { name: 'Outros', color: '#94a3b8' },
]

export function useCategories() {
  const { user } = useAuth()
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return
    const col = collection(db, 'users', user.uid, 'categories')

    const seed = async () => {
      const snap = await getDocs(col)
      if (snap.empty) {
        await Promise.all(DEFAULT_CATEGORIES.map(c => addDoc(col, c)))
      }
    }

    seed().then(() => {
      const unsubscribe = onSnapshot(col, snap => {
        setCategories(snap.docs.map(d => ({ id: d.id, ...d.data() })))
        setLoading(false)
      })
      return unsubscribe
    })
  }, [user])

  const addCategory = (name) => {
    const col = collection(db, 'users', user.uid, 'categories')
    const colors = ['#e879f9', '#fb923c', '#34d399', '#38bdf8', '#a78bfa', '#f472b6']
    const color = colors[categories.length % colors.length]
    return addDoc(col, { name, color })
  }

  const deleteCategory = async (id) => {
    const txCol = collection(db, 'users', user.uid, 'transactions')
    const snap = await getDocs(query(txCol, where('categoryId', '==', id)))
    if (!snap.empty) throw new Error('Categoria possui transações vinculadas')
    return deleteDoc(doc(db, 'users', user.uid, 'categories', id))
  }

  const updateCategory = (id, data) => {
    return updateDoc(doc(db, 'users', user.uid, 'categories', id), data)
  }

  return { categories, addCategory, deleteCategory, updateCategory, loading }
}
