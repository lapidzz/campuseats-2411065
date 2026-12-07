
import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { useCart } from '../hooks/useCart.js'
import { placeOrders } from '../services/orders.js'
import CartItem from '../components/CartItem.jsx'
import CheckoutForm from '../components/CheckoutForm.jsx'

export default function CartPage() {
  const navigate = useNavigate()

  const {
    cart,
    total,
    changeQty,
    removeFromCart,
    clearCart
  } = useCart()

  const { user } = useAuth()
  const [error, setError] = useState('')

  async function handlePlaceOrder(details) {
    setError('')

    try {
      await placeOrders(user, cart, details)
      clearCart()
      navigate('/orders')
    } catch (err) {
      setError(`Could not place the order: ${err.message}`)
    }
  }

  if (cart.length === 0) {
    return (
      <section className="empty-cart card">
        <h2>Your cart is empty</h2>

        <p className="muted">
          You have not added any food to your cart yet.
        </p>

        <Link className="btn empty-cart-button" to="/">
          Browse vendors
        </Link>
      </section>
    )
  }

  return (
    <section className="cart-page">
      <h2 className="cart-page-title">Your cart</h2>

      <div className="cart-layout">

        {/* LEFT SIDE: ORDER SUMMARY */}
        <div className="cart-order-panel card">

          <div className="panel-heading">
            <h3>Order summary</h3>

            <span className="muted">
              {cart.reduce((sum, line) => sum + line.qty, 0)} item(s)
            </span>
          </div>

          <ul className="cart-list">
            {cart.map((line) => (
              <CartItem
                key={`${line.item.vendorId}-${line.item.id}`}
                line={line}
                onChangeQty={changeQty}
                onRemove={() =>
                  removeFromCart(
                    line.item.id,
                    line.item.vendorId
                  )
                }
              />
            ))}
          </ul>

          <div className="cart-total-row">
            <span>Total</span>

            <strong>
              RM {total.toFixed(2)}
            </strong>
          </div>
        </div>

        {/* RIGHT SIDE: CHECKOUT FORM */}
        <div className="checkout-panel">

          {error && (
            <p className="field-error checkout-error" role="alert">
              {error}
            </p>
          )}

          <CheckoutForm
            defaultName={user?.displayName ?? ''}
            onPlaceOrder={handlePlaceOrder}
          />

        </div>
      </div>
    </section>
  )
}
