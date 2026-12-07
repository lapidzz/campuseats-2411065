
import SpecialCountdown from './SpecialCountdown.jsx'

function MenuItemCard({ item, onAdd }) {
  return (
    <article className="menu-card">
      <div className="menu-card-content">
        {item.special && (
          <SpecialCountdown endsAt={item.specialEndsAt} />
        )}

        <h3 className="menu-card-title">{item.name}</h3>

        <p className="menu-card-description">
          {item.description || 'A freshly prepared meal from this vendor.'}
        </p>
      </div>

      <div className="menu-card-footer">
        <p className="menu-card-price">
          RM {Number(item.price).toFixed(2)}
        </p>

        <button
          type="button"
          className="btn menu-add-button"
          onClick={() => onAdd(item)}
        >
          Add to Cart
        </button>
      </div>
    </article>
  )
}

export default MenuItemCard
