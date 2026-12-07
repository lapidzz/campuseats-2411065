
import MenuItemCard from './MenuItemCard.jsx'

function MenuList({ items, onAdd }) {
  if (!items || items.length === 0) {
    return (
      <p className="muted menu-empty">
        No items on this menu yet.
      </p>
    )
  }

  return (
    <div className="menu-grid">
      {items.map((item) => (
        <MenuItemCard
          key={item.id}
          item={item}
          onAdd={onAdd}
        />
      ))}
    </div>
  )
}

export default MenuList
