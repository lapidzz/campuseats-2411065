<<<<<<< HEAD
import { Outlet } from 'react-router'
import Header from './Header.jsx'
import Footer from './Footer.jsx'

// Layout wraps every page. <Outlet /> is where the matched child route renders.
function Layout() {
  return (
    <>
      <Header />
      <main className="container">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default Layout
=======
import { Outlet } from 'react-router';
import Header from './Header';
import Footer from './Footer';

export default function Layout() {
  return (
    <div className="app">
      <Header />
      <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto', minHeight: '60vh' }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
>>>>>>> 135b717b56a222a734bc16828fd94292a8f275ca
