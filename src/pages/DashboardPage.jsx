
import { useState } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { useSubscription } from '../hooks/useSubscription.js'

import {
  subscribeToMyVendor,
  setVendorOpen
} from '../services/vendors.js'

import VendorOrders from '../components/VendorOrders.jsx'
import MenuManager from '../components/MenuManager.jsx'
import { Loading } from '../components/Status.jsx'

function DashboardPage() {
  const { user } = useAuth()

  const { data: vendor, loading, error } =
    useSubscription(
      subscribeToMyVendor,
      [user?.uid]
    )

  const [message, setMessage] = useState('')

  async function handleOpen(isOpen) {
    try {
      await setVendorOpen(vendor.id, isOpen)
    } catch (err) {
      setMessage(err.message)
    }
  }

  if (loading) return <Loading />

  if (error) {
    return <p className="field-error">{error}</p>
  }

  if (!vendor) {
    return (
      <p className="muted">
        You do not own a shop yet.{' '}
        <Link to="/become-vendor">Apply</Link>.
      </p>
    )
  }

  return (
    <section className="vendor-dashboard">

      <h2 className="section-title">
        {vendor.name} dashboard
      </h2>

      <label>
        <input
          type="checkbox"
          checked={vendor.isOpen}
          onChange={(e) =>
            handleOpen(e.target.checked)
          }
        />
        {' '}Open now
      </label>

      {message && (
        <p className="field-error">{message}</p>
      )}

      <VendorOrders ownerUid={user.uid} />

      <MenuManager vendorId={vendor.id} />

    </section>
  )
}

export default DashboardPage
