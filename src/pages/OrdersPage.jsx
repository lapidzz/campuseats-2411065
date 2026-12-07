import { Link } from 'react-router'
import { useMyOrders } from '../hooks/useMyOrders.js' // REPLACE useCart with this
import { Loading, ErrorMessage } from '../components/Status.jsx'
import OrderStatus from '../components/OrderStatus.jsx'
import OrderActions from '../components/OrderActions.jsx' // NEW IMPORT

export default function OrdersPage() {
  const { orders, loading, error } = useMyOrders() // REPLACED

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />
  if (orders.length === 0) return <p>No orders yet. <Link to="/">Browse vendors</Link></p>

  return (
    <section>
      <h2>My orders</h2>
      <p className="muted">Status updates appear here live.</p>
      <ul className="order-list">
        {orders.map((order) => (
          <li key={order.id} className="card">
            <p className="cart-name">{order.vendorName} · pickup {order.pickupTime}</p>
            <p className="muted">{order.items.map((i) => `${i.qty} ${i.name}`).join(', ')}</p>
            <p className="muted">Placed {order.createdAt ? order.createdAt.toDate().toLocaleString('en-MY') : 'just now'}</p>
            <p className="price">RM {order.total.toFixed(2)}</p>
            
            <OrderStatus status={order.status} />
            
            {/* ADD THIS LINE UNDER ORDERSTATUS */}
            {order.status === 'Received' && <OrderActions order={order} />}
            
          </li>
        ))}
      </ul>
    </section>
  )
}