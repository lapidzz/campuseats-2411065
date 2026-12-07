
import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router'

import { lazy } from 'react'

import { AuthProvider } from './context/AuthProvider'
import CartProvider from './context/CartProvider.jsx'

import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import RoleRoute from './components/RoleRoute'

import HomePage from './pages/HomePage'
import VendorPage from './pages/VendorPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import CartPage from './pages/CartPage'
import OrdersPage from './pages/OrdersPage'
import NotFoundPage from './pages/NotFoundPage'

import BecomeVendorPage from './pages/BecomeVendorPage'

const DashboardPage = lazy(() =>
  import('./pages/DashboardPage.jsx')
)

const AdminPage = lazy(() =>
  import('./pages/AdminPage.jsx')
)

const SeedPage = lazy(() =>
  import('./pages/SeedPage.jsx')
)

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>

            <Route element={<Layout />}>

              {/* Public pages */}
              <Route
                index
                element={<HomePage />}
              />

              <Route
                path="vendor/:id"
                element={<VendorPage />}
              />

              <Route
                path="login"
                element={<LoginPage />}
              />

              <Route
                path="register"
                element={<RegisterPage />}
              />

              {/* Login required */}
              <Route element={<ProtectedRoute />}>

                <Route
                  path="cart"
                  element={<CartPage />}
                />

                <Route
                  path="orders"
                  element={<OrdersPage />}
                />

                <Route
                  path="become-vendor"
                  element={<BecomeVendorPage />}
                />

              </Route>

              {/* Vendor only */}
              <Route
                element={<RoleRoute roles={['vendor']} />}
              >
                <Route
                  path="dashboard"
                  element={<DashboardPage />}
                />
              </Route>

              {/* Admin only */}
              <Route
                element={<RoleRoute roles={['admin']} />}
              >
                <Route
                  path="admin"
                  element={<AdminPage />}
                />
              </Route>

              {/* Development seed page: admin only */}
              {import.meta.env.DEV && (
                <Route
                  element={<RoleRoute roles={['admin']} />}
                >
                  <Route
                    path="seed"
                    element={<SeedPage />}
                  />
                </Route>
              )}

              {/* Page not found */}
              <Route
                path="*"
                element={<NotFoundPage />}
              />

            </Route>

          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
