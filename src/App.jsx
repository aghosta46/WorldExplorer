
import { Route, Routes } from 'react-router'
import Layout from './components/Layout.jsx'
import Accueil from './pages/Accueil.jsx'
import FichePays from './pages/FichePays.jsx'
import ListePays from './pages/ListePays.jsx'
import PageIntrouvable from './pages/PageIntrouvable.jsx'
import PaysVisites from './pages/PaysVisites.jsx'
import useVisites from './hooks/useVisites.js'

export default function App() {
  const visites = useVisites()
  const codesVisites = visites.codesVisites

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          index
          element={
            <Accueil nombreVisites={codesVisites.length} />
          }
        />

        <Route
          path="pays"
          element={<ListePays />}
        />

        <Route
          path="pays/:code"
          element={
            <FichePays
              codesVisites={codesVisites}
              basculerVisite={visites.basculerVisite}
            />
          }
        />

        <Route
          path="visites"
          element={
            <PaysVisites
              codesVisites={codesVisites}
              basculerVisite={visites.basculerVisite}
            />
          }
        />
      </Route>

      <Route element={<Layout navigationActive={false} />}>
        <Route
          path="*"
          element={<PageIntrouvable />}
        />
      </Route>
    </Routes>
  )
}
