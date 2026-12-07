<<<<<<< HEAD
import { Link, useParams } from 'react-router'
import { useVendors } from '../hooks/useVendors.js'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

// The :id part of /vendor/:id arrives through useParams().
function VendorPage() {
  const { id } = useParams()
  const { vendors, loading, error, reload } = useVendors()

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={reload} />

  const vendor = vendors.find((v) => v.id === id)
  if (!vendor) {
    return (
      <section>
        <h2 className="section-title">Vendor not found</h2>
        <p className="muted">There is no vendor called “{id}”. <Link to="/">Back to vendors</Link></p>
      </section>
    )
  }

  return (
    <section>
      <p><Link to="/">← All vendors</Link></p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">{vendor.location} · {vendor.openHours}</p>
      <MenuList items={vendor.menu} />
    </section>
  )
}

export default VendorPage
=======
import { useParams } from 'react-router';
import { useVendors } from '../hooks/useVendors';
import { useCart } from '../hooks/useCart';
import MenuList from '../components/MenuList';
import { Loading, ErrorMessage } from '../components/Status';

export default function VendorPage() {
  const { id } = useParams();
  const { vendors, loading, error, reload } = useVendors();
  const { addToCart } = useCart();

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;

  const vendor = vendors.find(v => v.id === id);

  if (!vendor) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
        <h2>Vendor not found</h2>
        <p>The vendor ID "{id}" does not exist.</p>
      </div>
    );
  }

  return (
    <div>
      <h2>Menu: {vendor.name}</h2>
      <p className="muted" style={{ marginBottom: '20px' }}>{vendor.location} | Open: {vendor.openHours}</p>
      <MenuList items={vendor.menu} onAdd={addToCart} />
    </div>
  );
}
>>>>>>> 135b717b56a222a734bc16828fd94292a8f275ca
