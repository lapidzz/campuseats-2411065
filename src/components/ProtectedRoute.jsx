import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { Loading } from './Status.jsx'

function ProtectedRoute() {
  const { user, loading } = useAuth()
  const location = useLocation()

  // Wait until Firebase finishes checking the login status
  if (loading) return <Loading />

  // If user is not logged in, redirect to Login page
  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location.pathname }}
      />
    )
  }

  // If user is logged in, display the protected page
  return <Outlet />
}

export default ProtectedRoute