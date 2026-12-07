<<<<<<< HEAD
import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <section>
      <h2 className="section-title">Page not found</h2>
      <p className="muted">That page does not exist. <Link to="/">Go to the home page</Link></p>
    </section>
  )
}

export default NotFoundPage
=======
import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
      <h2>404 - Page Not Found</h2>
      <Link to="/" className="btn" style={{ display: 'inline-block', marginTop: '1rem', textDecoration: 'none' }}>Go Home</Link>
    </div>
  );
}
>>>>>>> 135b717b56a222a734bc16828fd94292a8f275ca
