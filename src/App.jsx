
import { lazy } from 'react'
import { Route, Routes } from 'react-router'
import Layout from './components/Layout.jsx'
import PageIntrouvable from './pages/PageIntrouvable.jsx'
import useVisites from './hooks/useVisites.js'

const Accueil = lazy(() => import('./pages/Accueil.jsx'))
const FichePays = lazy(() => import('./pages/FichePays.jsx'))
const Explorer = lazy(() => import('./pages/Explorer.jsx'))
const PaysVisites = lazy(() => import('./pages/PaysVisites.jsx'))

export default function App() {
  const visites = useVisites()
  const codesVisites = visites.codesVisites

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          index
          element={
            <Accueil codesVisites={codesVisites} />
          }
        />

        <Route
          path="pays"
          element={<Explorer codesVisites={codesVisites} basculerVisite={visites.basculerVisite} />}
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
