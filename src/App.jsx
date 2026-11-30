import { Route, Routes } from 'react-router'
import Layout from './components/Layout.jsx'
import Accueil from './pages/Accueil.jsx'
import Explorer from './pages/Explorer.jsx'
import FichePays from './pages/FichePays.jsx'
import PageIntrouvable from './pages/PageIntrouvable.jsx'
import PaysVisites from './pages/PaysVisites.jsx'

export default function App({ visites, Compteur, Grille }) {
  const codesVisites = visites?.codesVisites

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Accueil nombreVisites={codesVisites?.length} Compteur={Compteur} />} />
        <Route path="pays" element={<Explorer />} />
        <Route path="pays/:code" element={<FichePays />} />
        <Route
          path="visites"
          element={
            <PaysVisites
              codesVisites={codesVisites}
              basculerVisite={visites?.basculerVisite}
              Compteur={Compteur}
              Grille={Grille}
            />
          }
        />
      </Route>
      <Route element={<Layout navigationActive={false} />}>
        <Route path="*" element={<PageIntrouvable />} />
      </Route>
    </Routes>
  )
}
