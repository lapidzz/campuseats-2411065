
import { useCallback, useMemo } from 'react'
import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

export default function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage('campuseats-cart', [])

  // Add item to cart
  const addToCart = useCallback((item) => {
    setCart((current) => {
      const existing = current.find(
        (line) =>
          line.item.id === item.id &&
          line.item.vendorId === item.vendorId
      )

      if (existing) {
        return current.map((line) =>
          line.item.id === item.id &&
          line.item.vendorId === item.vendorId
            ? { ...line, qty: line.qty + 1 }
            : line
        )
      }

      return [...current, { item, qty: 1 }]
    })
  }, [setCart])

  // Change item quantity
  const changeQty = useCallback((itemId, vendorId, amount) => {
    setCart((current) =>
      current
        .map((line) =>
          line.item.id === itemId &&
          line.item.vendorId === vendorId
            ? { ...line, qty: line.qty + amount }
            : line
        )
        .filter((line) => line.qty > 0)
    )
  }, [setCart])

  // Remove item from cart
  const removeFromCart = useCallback((itemId, vendorId) => {
    setCart((current) =>
      current.filter(
        (line) =>
          !(
            line.item.id === itemId &&
            (vendorId === undefined ||
              line.item.vendorId === vendorId)
          )
      )
    )
  }, [setCart])

  // TODO 1: Clear cart using useCallback
  const clearCart = useCallback(() => {
    setCart([])
  }, [setCart])

  // Memoize context value
  const value = useMemo(() => {
    const count = cart.reduce(
      (sum, line) => sum + line.qty,
      0
    )

    const total = cart.reduce(
      (sum, line) => sum + line.item.price * line.qty,
      0
    )

    return {
      cart,
      count,
      total,
      addToCart,
      changeQty,
      removeFromCart,
      clearCart,
    }
  }, [
    cart,
    addToCart,
    changeQty,
    removeFromCart,
    clearCart,
  ])

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}
