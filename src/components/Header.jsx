import { NavLink, useNavigate } from 'react-router'
import { useCart } from '../hooks/useCart'
import { useAuth } from '../hooks/useAuth.js'

function Header() {
  const { count } = useCart()
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/')
  }

  return (
    <header className="header">
      <h1 className="logo">CampusEats</h1>

      <nav className="nav">
        <NavLink
          to="/"
          end
          style={{ color: '#fff', textDecoration: 'none' }}
        >
          Vendors
        </NavLink>

        <NavLink
          to="/cart"
          style={{ color: '#fff', textDecoration: 'none' }}
        >
          Cart <span className="badge">{count}</span>
        </NavLink>

        <NavLink
          to="/orders"
          style={{ color: '#fff', textDecoration: 'none' }}
        >
          My Orders
        </NavLink>

        {user ? (
          <>
            <span className="user-name">
              Hi, {user.displayName || user.email}
            </span>

            <button
              type="button"
              className="link"
              onClick={handleLogout}
            >
              Log out
            </button>
          </>
        ) : (
          <NavLink to="/login">Log in</NavLink>
        )}
      </nav>
    </header>
  )
}

export default Header