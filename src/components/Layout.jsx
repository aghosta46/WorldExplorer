import { Suspense } from 'react'
import { Outlet } from 'react-router'
import Footer from './Footer.jsx'
import Menu from './Menu.jsx'

export default function Layout({ navigationActive = true }) {
  return (
    <>
      <a className="lien-contenu" href="#contenu">Aller au contenu</a>
      <Menu navigationActive={navigationActive} />
      <main className="site-content" id="contenu" tabIndex={-1}>
        <Suspense fallback={<p role="status">Chargement de la page…</p>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
