<<<<<<< HEAD
// One row in the cart. It shows data and reports button clicks upward; it owns no state.
function CartItem({ line, onChangeQty, onRemove }) {
  const { item, qty } = line
  return (
    <li className="cart-line">
      <div>
        <p className="cart-name">{item.name}</p>
        <p className="muted">RM {item.price.toFixed(2)} each</p>
      </div>
      <div className="qty">
        <button type="button" aria-label={`Remove one ${item.name}`} onClick={() => onChangeQty(item.id, -1)}>−</button>
        <span>{qty}</span>
        <button type="button" aria-label={`Add one ${item.name}`} onClick={() => onChangeQty(item.id, 1)}>+</button>
      </div>
      <p className="line-total">RM {(item.price * qty).toFixed(2)}</p>
      <button type="button" className="link danger" onClick={() => onRemove(item.id)}>Remove</button>
    </li>
  )
}

export default CartItem
=======
// One row in the cart. It shows data and reports clicks upward; it owns no state.
function CartItem({ line, onChangeQty, onRemove }) {
 const { item, qty } = line
 return (
 <li className="cart-line">
 <div>
 <p className="cart-name">{item.name}</p>
 <p className="muted">RM {item.price.toFixed(2)} each</p>
 </div>
 <div className="qty">
 <button type="button" onClick={() => onChangeQty(item.id, -1)}>−</button>
 <span>{qty}</span>
 <button type="button" onClick={() => { /* TODO: add one */ }}>+</button>
 </div>
 <p className="line-total">RM {/* TODO: price × qty, 2 decimals */}</p>
 <button type="button" className="link danger" onClick={() => { /* TODO
*/ }}>Remove</button>
 </li>
 )
}
export default CartItem
>>>>>>> 135b717b56a222a734bc16828fd94292a8f275ca
