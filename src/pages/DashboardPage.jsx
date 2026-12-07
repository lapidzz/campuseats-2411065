
import { useAuth } from '../hooks/useAuth.js'

function DashboardPage() {
  const { profile } = useAuth()

  return (
    <section className="card">
      <h2>Vendor Dashboard</h2>

      <p>Welcome, {profile?.name}</p>

      <p>
        Your vendor account has been approved.
      </p>

      <p className="muted">
        Menu and order management will be added in B3.
      </p>
    </section>
  )
}

export default DashboardPage
