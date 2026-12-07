<<<<<<< HEAD
import { Link } from 'react-router'
import { useCart } from '../hooks/useCart.js'

function OrdersPage() {
  const { orders } = useCart()

  if (orders.length === 0) {
    return (
      <section>
        <h2 className="section-title">My orders</h2>
        <p className="muted">No orders yet. <Link to="/">Browse vendors</Link></p>
      </section>
    )
  }

  return (
    <section>
      <h2 className="section-title">My orders</h2>
      <ul className="order-list">
        {orders.map((order) => (
          <li key={order.id} className="card">
            <p className="cart-name">
              Pickup {order.pickupTime} · Mahallah {order.mahallah}
            </p>
            <p className="muted">
              {order.lines.map((l) => `${l.qty}× ${l.item.name}`).join(', ')}
            </p>
            <p className="price">RM {order.total.toFixed(2)}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default OrdersPage
=======
import { useCart } from '../hooks/useCart';
import { Link } from 'react-router';

export default function OrdersPage() {
  const { orders } = useCart();

  if (orders.length === 0) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
        <h2>No orders yet</h2>
        <Link to="/" className="btn" style={{ display: 'inline-block', marginTop: '1rem', textDecoration: 'none' }}>Browse Vendors</Link>
      </div>
    );
  }

  return (
    <div>
      <h2>My Orders</h2>
      {orders.map((order, index) => (
        <div key={index} className="card" style={{ marginBottom: '1rem', padding: '1rem' }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#005a44' }}>Order #{orders.length - index}</h3>
          <p><strong>Name:</strong> {order.name} | <strong>Pickup:</strong> {order.pickupTime}</p>
          <ul>
            {order.items.map(item => (
              <li key={item.item.id}>{item.qty}x {item.item.name} - RM {(item.item.price * item.qty).toFixed(2)}</li>
            ))}
          </ul>
          <p style={{ textAlign: 'right', fontWeight: 'bold' }}>Total: RM {order.total.toFixed(2)}</p>
        </div>
      ))}
    </div>
  );
}
>>>>>>> 135b717b56a222a734bc16828fd94292a8f275ca
