import MenuItemCard from './MenuItemCard.jsx'
<<<<<<< HEAD
import { useCart } from '../hooks/useCart.js'

// MenuList gets addToCart from context instead of an onAdd prop.
function MenuList({ items }) {
  const { addToCart } = useCart()

  if (items.length === 0) {
    return <p className="muted">No items on this menu yet.</p>
  }

  return (
    <div className="grid">
      {items.map((item) => (
        <MenuItemCard key={item.id} item={item} onAdd={addToCart} />
=======

function MenuList({ items, onAdd }) {    // ← TAMBAH 'onAdd' di sini
  if (items.length === 0) {
    return <p className="muted">No items on this menu yet.</p>
  }
  return (
    <div className="grid">
      {items.map((item) => (
        <MenuItemCard key={item.id} item={item} onAdd={onAdd} />
>>>>>>> 135b717b56a222a734bc16828fd94292a8f275ca
      ))}
    </div>
  )
}
<<<<<<< HEAD

export default MenuList
=======
export default MenuList
>>>>>>> 135b717b56a222a734bc16828fd94292a8f275ca
