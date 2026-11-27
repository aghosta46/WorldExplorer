import { Link, NavLink } from 'react-router'
import globe from '../assets/globe.svg'

const rubriques = [
  { chemin: '/', titre: 'Accueil' },
  { chemin: '/pays', titre: 'Explorer' },
  { chemin: '/visites', titre: 'Mes pays visités' },
]

export default function Menu({ navigationActive }) {
  const LienMenu = navigationActive ? NavLink : Link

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
    </header>
  )
}
