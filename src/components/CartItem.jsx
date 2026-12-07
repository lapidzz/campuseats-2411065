function CartItem({ line, onChangeQty, onRemove }) {
  const { item, qty } = line

  return (
    <li className="cart-line">
      <div>
        <p className="cart-name">{item.name}</p>
        <p className="muted">
          RM {Number(item.price).toFixed(2)} each
        </p>
      </div>

      <div className="qty">
        <button
          type="button"
          onClick={() =>
            onChangeQty(item.id, item.vendorId, -1)
          }
        >
          −
        </button>

        <span>{qty}</span>

        <button
          type="button"
          onClick={() =>
            onChangeQty(item.id, item.vendorId, 1)
          }
        >
          +
        </button>
      </div>

      <p className="line-total">
        RM {(item.price * qty).toFixed(2)}
      </p>

      <button
        type="button"
        className="link danger"
        onClick={onRemove}
      >
        Remove
      </button>
    </li>
  )
}

export default CartItem