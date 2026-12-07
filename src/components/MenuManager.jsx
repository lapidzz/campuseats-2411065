
import { useState } from 'react'
import { useSubscription } from '../hooks/useSubscription.js'

import {
  subscribeToMenu,
  addMenuItem,
  setItemAvailable,
  deleteMenuItem
} from '../services/vendors.js'

import { Loading } from './Status.jsx'

const EMPTY = {
  name: '',
  description: '',
  price: '',
  category: '',
  photoUrl: ''
}

function MenuManager({ vendorId }) {
  const { data: menu, loading, error: loadError } =
    useSubscription(
      subscribeToMenu,
      [vendorId],
      []
    )

  const [values, setValues] = useState(EMPTY)
  const [error, setError] = useState('')

  const handleChange = (e) =>
    setValues((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }))

  async function handleAdd(e) {
    e.preventDefault()

    const price = Number(values.price)

    if (
      !values.name.trim() ||
      !Number.isFinite(price) ||
      !(price > 0)
    ) {
      return setError(
        'Name and a price above 0 are required.'
      )
    }

    setError('')

    try {
      await addMenuItem(vendorId, {
        ...values,
        name: values.name.trim(),
        price
      })

      setValues(EMPTY)
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleAvailability(itemId, available) {
    try {
      await setItemAvailable(
        vendorId,
        itemId,
        available
      )
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleDelete(itemId) {
    if (!window.confirm('Delete this menu item?')) {
      return
    }

    try {
      await deleteMenuItem(vendorId, itemId)
    } catch (err) {
      setError(err.message)
    }
  }

  if (loading) return <Loading />

  if (loadError) {
    return <p className="field-error">{loadError}</p>
  }

  return (
    <div className="dash-grid">

      <div className="card">

        <h3>Menu</h3>

        {menu.length === 0 && (
          <p className="muted">
            No menu items yet.
          </p>
        )}

        <ul className="cart-list">

          {menu.map((item) => (
            <li
              key={item.id}
              className="cart-line"
            >
              <p className="cart-name">
                {item.name} · RM{' '}
                {Number(item.price).toFixed(2)}
              </p>

              <label>
                <input
                  type="checkbox"
                  checked={item.available}
                  onChange={(e) =>
                    handleAvailability(
                      item.id,
                      e.target.checked
                    )
                  }
                />
                {' '}Available
              </label>

              <button
                type="button"
                className="link danger"
                onClick={() =>
                  handleDelete(item.id)
                }
              >
                Delete
              </button>

            </li>
          ))}

        </ul>
      </div>

      <form
        className="card form"
        onSubmit={handleAdd}
      >
        <h3>Add an item</h3>

        {[
          'name',
          'description',
          'price',
          'category',
          'photoUrl'
        ].map((f) => (
          <input
            key={f}
            name={f}
            placeholder={
              f === 'photoUrl'
                ? 'Photo link (optional)'
                : f
            }
            type={
              f === 'price' ? 'number' : 'text'
            }
            step={
              f === 'price' ? '0.01' : undefined
            }
            value={values[f]}
            onChange={handleChange}
          />
        ))}

        {error && (
          <p className="field-error" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="btn"
        >
          Add item
        </button>

      </form>
    </div>
  )
}

export default MenuManager
