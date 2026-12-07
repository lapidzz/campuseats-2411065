<<<<<<< HEAD
// Small components for the three states of fetched data.
export function Loading() {
  return <p className="muted" role="status">Loading…</p>
}

export function ErrorMessage({ message, onRetry }) {
  return (
    <div className="card error" role="alert">
      <p>Could not load menus: {message}</p>
      <button className="btn" onClick={onRetry}>Try again</button>
    </div>
  )
=======
// Small components for the loading and error states of fetched data.
export function Loading() {
 return <p className="muted" role="status">Loading menus…</p>
}
export function ErrorMessage({ message, onRetry }) {
 return (
 <div className="card error" role="alert">
 <p>Could not load menus: {message}</p>
 <button className="btn" onClick={onRetry}>Try again</button>
 </div>
 )
>>>>>>> 135b717b56a222a734bc16828fd94292a8f275ca
}
