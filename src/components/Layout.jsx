import { Outlet } from 'react-router'
import Footer from './Footer.jsx'
import Menu from './Menu.jsx'

export default function Layout({ navigationActive = true }) {
  return (
    <>
      <Menu navigationActive={navigationActive} />
      <main className="site-content">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
