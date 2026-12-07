import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import globe from '../assets/globe.svg'

const rubriques = [
  { chemin: '/', titre: 'Accueil' },
  { chemin: '/pays', titre: 'Explorer' },
  { chemin: '/visites', titre: 'Mes pays visités' },
]

export default function Menu({ navigationActive }) {
  const [sombre, setSombre] = useState(() => document.documentElement.dataset.theme === 'dark')
  const libelleTheme = sombre ? 'Passer au mode clair' : 'Passer au mode sombre'
  const LienMenu = navigationActive ? NavLink : Link

  function basculerTheme() {
    const theme = sombre ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    setSombre(!sombre)
    try {
      localStorage.setItem('worldexplorer.theme', theme)
    } catch {
      // Le bouton reste utilisable pendant la session.
    }
  }

  return (
    <header className="site-header">
      <Link className="site-brand" to="/">
        <img src={globe} width="32" height="32" alt="" />
        WorldExplorer
      </Link>
      <nav className="site-nav" aria-label="Navigation principale">
        {rubriques.map(({ chemin, titre }) => (
          <LienMenu key={chemin} to={chemin} end={navigationActive ? chemin === '/' : undefined}>
            {titre}
          </LienMenu>
        ))}
      </nav>
      <button type="button" className="theme" onClick={basculerTheme} aria-label={libelleTheme} title={libelleTheme}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          {sombre
            ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2" /></>
            : <path d="M20.5 15.2A8.8 8.8 0 0 1 8.8 3.5a8.8 8.8 0 1 0 11.7 11.7Z" />}
        </svg>
      </button>
    </header>
  )
}
