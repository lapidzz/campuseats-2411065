import { useMemo } from 'react'
import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

export default function CartProvider({ children }) {
  // Save cart in localStorage
  const [cart, setCart] = useLocalStorage('campuseats-cart', [])

  // Add item to cart
  function addToCart(item) {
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
  }

  // Change item quantity
  function changeQty(itemId, vendorId, amount) {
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
  }

  // Remove item from cart
  function removeFromCart(itemId, vendorId) {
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
  }

  // Clear entire cart
  function clearCart() {
    setCart([])
  }

  // Calculate total price
  const total = useMemo(
    () =>
      cart.reduce(
        (sum, line) => sum + line.item.price * line.qty,
        0
      ),
    [cart]
  )

  // Calculate total quantity
  const count = useMemo(
    () => cart.reduce((sum, line) => sum + line.qty, 0),
    [cart]
  )

  const value = {
    cart,
    count,
    total,
    addToCart,
    changeQty,
    removeFromCart,
    clearCart,
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}