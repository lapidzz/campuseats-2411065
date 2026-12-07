import { useEffect, useState } from 'react'
import { subscribeToMyOrders } from '../services/orders.js'
import { useAuth } from './useAuth.js'

export function useMyOrders() {
  const { user } = useAuth()

  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!user) return undefined

    const unsubscribe = subscribeToMyOrders(
      user.uid,

      (data) => {
        setOrders(data)
        setError(null)
        setLoading(false)
      },

      (err) => {
        setError(err.message)
        setLoading(false)
      }
    )

    return unsubscribe
  }, [user])

  return {
    orders: user ? orders : [],
    loading: user ? loading : false,
    error,
  }
}