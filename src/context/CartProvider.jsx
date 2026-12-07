<<<<<<< HEAD
import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

// CartProvider owns the cart and the orders, and shares them with every component below it.
// No more passing cart props through Header, pages and lists (prop drilling).
export function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage('campuseats-cart', [])
  const [orders, setOrders] = useLocalStorage('campuseats-orders', [])

  function addToCart(item) {
    setCart((prev) => {
      const existing = prev.find((line) => line.item.id === item.id)
      if (existing) {
        return prev.map((line) => (line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line))
      }
      return [...prev, { item, qty: 1 }]
    })
  }

  function changeQty(itemId, delta) {
    setCart((prev) =>
      prev
        .map((line) => (line.item.id === itemId ? { ...line, qty: line.qty + delta } : line))
        .filter((line) => line.qty > 0),
    )
  }

  function removeFromCart(itemId) {
    setCart((prev) => prev.filter((line) => line.item.id !== itemId))
  }

  function placeOrder(details) {
    const order = {
      id: `ord-${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...details,
      lines: cart,
      total: cart.reduce((sum, line) => sum + line.item.price * line.qty, 0),
    }
    setOrders((prev) => [order, ...prev])
    setCart([])
    return order
  }

  const count = cart.reduce((sum, line) => sum + line.qty, 0)
  const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0)

  const value = { cart, orders, count, total, addToCart, changeQty, removeFromCart, placeOrder }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
=======
import { useLocalStorage } from '../hooks/useLocalStorage';
import { CartContext } from './cart-context';

export function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage('cart', []);
  const [orders, setOrders] = useLocalStorage('orders', []);

  const count = cart.reduce((sum, line) => sum + line.qty, 0);
  const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0);

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((line) => line.item.id === item.id);
      if (existing) {
        return prev.map((line) => line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line);
      }
      return [...prev, { item, qty: 1 }];
    });
  };

  const changeQty = (itemId, delta) => {
    setCart((prev) => {
      return prev.map((line) => {
        if (line.item.id === itemId) {
          return { ...line, qty: line.qty + delta };
        }
        return line;
      }).filter((line) => line.qty > 0); 
    });
  };

  const removeFromCart = (itemId) => {
    setCart((prev) => prev.filter((line) => line.item.id !== itemId));
  };

  const placeOrder = (details) => {
    const orderTotal = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0);
    const newOrder = { ...details, total: orderTotal, date: new Date().toISOString(), items: cart };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
  };

  return (
    <CartContext.Provider value={{ cart, orders, count, total, addToCart, changeQty, removeFromCart, placeOrder }}>
      {children}
    </CartContext.Provider>
  );
}
>>>>>>> 135b717b56a222a734bc16828fd94292a8f275ca
