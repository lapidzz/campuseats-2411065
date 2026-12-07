
import { useState } from 'react'

const MAHALLAHS = [
  'Ali',
  'Aminah',
  'Faruq',
  'Asiah',
  'Bilal',
  'Hafsa',
  'Uthman',
  'Zubair'
]

function validate(values) {
  const errors = {}

  if (values.name.trim().length < 3) {
    errors.name = 'Enter your name (at least 3 characters).'
  }

  if (!values.mahallah) {
    errors.mahallah = 'Choose your mahallah.'
  }

  if (!values.pickupTime) {
    errors.pickupTime = 'Choose a pickup time.'
  } else if (
    values.pickupTime < '07:00' ||
    values.pickupTime > '22:00'
  ) {
    errors.pickupTime = 'Pickup must be between 07:00 and 22:00.'
  }

  return errors
}

function CheckoutForm({ defaultName = '', onPlaceOrder }) {
  const [values, setValues] = useState({
    name: defaultName,
    mahallah: '',
    pickupTime: ''
  })

  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target

    setValues((previous) => ({
      ...previous,
      [name]: value
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const foundErrors = validate(values)
    setErrors(foundErrors)

    if (Object.keys(foundErrors).length === 0) {
      onPlaceOrder(values)
    }
  }

  return (
    <form
      className="card form checkout-form"
      onSubmit={handleSubmit}
      noValidate
    >

      <div className="checkout-heading">
        <h3>Checkout</h3>
        <p className="muted">Enter your pickup details</p>
      </div>

      {/* NAME */}
      <div className="form-field">
        <label htmlFor="name">Name</label>

        <input
          id="name"
          name="name"
          value={values.name}
          onChange={handleChange}
          placeholder="Enter your name"
        />

        {errors.name && (
          <p className="field-error">{errors.name}</p>
        )}
      </div>

      {/* MAHALLAH AND PICKUP TIME */}
      <div className="checkout-fields-row">

        <div className="form-field">
          <label htmlFor="mahallah">Mahallah</label>

          <select
            id="mahallah"
            name="mahallah"
            value={values.mahallah}
            onChange={handleChange}
          >
            <option value="">Select mahallah</option>

            {MAHALLAHS.map((mahallah) => (
              <option key={mahallah} value={mahallah}>
                {mahallah}
              </option>
            ))}
          </select>

          {errors.mahallah && (
            <p className="field-error">{errors.mahallah}</p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="pickupTime">Pickup time</label>

          <input
            type="time"
            id="pickupTime"
            name="pickupTime"
            min="07:00"
            max="22:00"
            value={values.pickupTime}
            onChange={handleChange}
          />

          {errors.pickupTime && (
            <p className="field-error">{errors.pickupTime}</p>
          )}
        </div>

      </div>

      <button type="submit" className="btn checkout-submit">
        Place order
      </button>

    </form>
  )
}

export default CheckoutForm
