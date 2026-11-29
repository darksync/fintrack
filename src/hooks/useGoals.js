import { doc, onSnapshot, setDoc } from 'firebase/firestore'
import { useEffect, useState } from 'react'
import { db } from '../firebase'
import { useAuth } from './useAuth'

export function useGoals() {
  const { user } = useAuth()
  const [goals, setGoals] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return
    const ref = doc(db, 'users', user.uid, 'settings', 'goals')
    const unsubscribe = onSnapshot(ref, snap => {
      setGoals(snap.exists() ? snap.data() : {})
      setLoading(false)
    })
    return unsubscribe
  }, [user])

  const saveGoal = (categoryId, amount) => {
    const ref = doc(db, 'users', user.uid, 'settings', 'goals')
    return setDoc(ref, { [categoryId]: Number(amount) }, { merge: true })
  }

  const removeGoal = (categoryId) => {
    const ref = doc(db, 'users', user.uid, 'settings', 'goals')
    const updated = { ...goals }
    delete updated[categoryId]
    return setDoc(ref, updated)
  }

  return { goals, saveGoal, removeGoal, loading }
}
