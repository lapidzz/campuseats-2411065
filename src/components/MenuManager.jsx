
import { useState } from 'react'
import { useSubscription } from '../hooks/useSubscription.js'

import {
  subscribeToMenu,
  addMenuItem,
  setItemAvailable,
  deleteMenuItem,
  setDailySpecial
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
  const [message, setMessage] = useState('')

  const [specialTimes, setSpecialTimes] =
    useState({})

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
      price <= 0
    ) {
      return setError(
        'Name and a price above 0 are required.'
      )
    }

    setError('')
    setMessage('')

    try {
      await addMenuItem(vendorId, {
        ...values,
        name: values.name.trim(),
        price,
        special: false,
        specialEndsAt: null
      })

      setValues(EMPTY)
      setMessage('Menu item added.')
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleAvailability(itemId, available) {
    try {
      setError('')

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
      setError('')
      await deleteMenuItem(vendorId, itemId)
      setMessage('Menu item deleted.')
    } catch (err) {
      setError(err.message)
    }
  }

  // Week 7 B6 - Save daily special
  async function handleSpecial(item) {
    setError('')
    setMessage('')

    try {
      await setDailySpecial(
        vendorId,
        item.id,
        true,
        specialTimes[item.id]
      )

      setMessage(
        `${item.name} is now a daily special.`
      )
    } catch (err) {
      setError(err.message)
    }
  }

  // Week 7 B6 - Remove daily special
  async function handleRemoveSpecial(item) {
    setError('')
    setMessage('')

    try {
      await setDailySpecial(
        vendorId,
        item.id,
        false,
        null
      )

      setMessage(
        `Daily special removed from ${item.name}.`
      )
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

        {error && (
          <p className="field-error" role="alert">
            {error}
          </p>
        )}

        {message && (
          <p role="status" style={{ color: 'green' }}>
            {message}
          </p>
        )}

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
                onClick={() => handleDelete(item.id)}
              >
                Delete
              </button>

              {/* Week 7 B6 - Daily Special */}

              <div className="special-controls">

                <strong>Daily Special</strong>

                {item.special && (
                  <p className="special-label">
                    {item.specialEndsAt?.toMillis?.() > Date.now()
                      ? 'Special active'
                      : 'Special expired'}
                  </p>
                )}

                {item.specialEndsAt && (
                  <p className="muted">
                    Ends at:{' '}
                    {item.specialEndsAt
                      .toDate()
                      .toLocaleString('en-MY')}
                  </p>
                )}

                <label>
                  Special end time
                </label>

                <input
                  type="time"
                  value={specialTimes[item.id] || ''}
                  onChange={(e) =>
                    setSpecialTimes((prev) => ({
                      ...prev,
                      [item.id]: e.target.value
                    }))
                  }
                />

                <button
                  type="button"
                  className="btn btn-small"
                  onClick={() => handleSpecial(item)}
                >
                  {item.special
                    ? 'Update Special'
                    : 'Set Daily Special'}
                </button>

                {item.special && (
                  <button
                    type="button"
                    className="link danger"
                    onClick={() =>
                      handleRemoveSpecial(item)
                    }
                  >
                    Remove Special
                  </button>
                )}

              </div>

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
