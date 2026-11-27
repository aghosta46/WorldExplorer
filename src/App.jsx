import { Route, Routes } from 'react-router'
import Layout from './components/Layout.jsx'
import Accueil from './pages/Accueil.jsx'
import FichePays from './pages/FichePays.jsx'
import ListePays from './pages/ListePays.jsx'
import PageIntrouvable from './pages/PageIntrouvable.jsx'
import PaysVisites from './pages/PaysVisites.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Accueil />} />
        <Route path="pays" element={<ListePays />} />
        <Route path="pays/:code" element={<FichePays />} />
        <Route path="visites" element={<PaysVisites />} />
      </Route>
      <Route element={<Layout navigationActive={false} />}>
        <Route path="*" element={<PageIntrouvable />} />
      </Route>
    </Routes>
  )
}
