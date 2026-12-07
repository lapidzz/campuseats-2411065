
import SpecialCountdown from './SpecialCountdown.jsx'
import { memo } from 'react'

function MenuItemCard({ item, onAdd }) {
  return (
    <article className="menu-card">

      {item.photoUrl ? (
        <img
          className="photo"
          src={item.photoUrl}
          alt={item.name}
        />
      ) : (
        <div className="photo-placeholder">
          {item.name.charAt(0).toUpperCase()}
        </div>
      )}

      <div className="menu-card-content">

        {item.special && (
          <SpecialCountdown
            endsAt={item.specialEndsAt}
          />
        )}

        <h3 className="menu-card-title">
          {item.name}
        </h3>

        <p className="menu-card-description">
          {item.description ||
            'A freshly prepared meal from this vendor.'}
        </p>

      </div>

      <div className="menu-card-footer">

        <p className="menu-card-price">
          RM {Number(item.price).toFixed(2)}
        </p>

        <button
          type="button"
          className="btn menu-add-button"
          disabled={!item.available}
          onClick={() => onAdd(item)}
        >
          {item.available
            ? 'Add to Cart'
            : 'Sold Out'}
        </button>

      </div>

    </article>
  )
}

export default memo(MenuItemCard)
