
import { Suspense } from 'react'
import { Outlet } from 'react-router'
import Header from './Header'
import Footer from './Footer'
import { Loading } from './Status.jsx'

export default function Layout() {
  return (
    <div className="app">
      <Header />

      <main
        style={{
          padding: '20px',
          maxWidth: '1200px',
          margin: '0 auto',
          minHeight: '60vh',
        }}
      >
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </main>

      <Footer />
    </div>
  )
}
