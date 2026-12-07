
import { useParams } from 'react-router'
import { useVendor } from '../hooks/useVendor'
import { useCart } from '../hooks/useCart'
import MenuList from '../components/MenuList'
import { useMemo } from 'react'

import {
  Loading,
  ErrorMessage
} from '../components/Status'

export default function VendorPage() {
  const { id } = useParams()

  const { vendor, menu, loading, error } =
    useVendor(id)

  const { addToCart } = useCart()
  const menuItems = useMemo(() => {
  if (!vendor || !menu) return []

  return menu.map((item) => ({
    ...item,
    vendorId: id,
    vendorName: vendor.name,
    vendorOwnerUid: vendor.ownerUid ?? null,
  }))
}, [menu, vendor, id])

  if (loading) return <Loading />

  if (error) {
    return <ErrorMessage message={error} />
  }

  if (!vendor) {
    return (
      <div
        className="card"
        style={{
          textAlign: 'center',
          padding: '3rem'
        }}
      >
        <h2>Vendor not found</h2>

        <p>
          The vendor ID "{id}" does not exist.
        </p>
      </div>
    )
  }

  const menuWithVendor = menuItems

  return (
    <div>
      <h2>Menu: {vendor.name}</h2>

      <p className="muted">
        {vendor.location} · {vendor.openHours}
      </p>

      <p>
        {vendor.isOpen ? 'Open now' : 'Closed'}
      </p>

      <MenuList
      items={menuItems}
      onAdd={addToCart}
      />
    </div>
  )
}
