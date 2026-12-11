import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { CmsLayout, SiteLayout } from './components/ui'
import HomePage from './pages/HomePage'
import PawartaPage from './pages/PawartaPage'
import OpiniPage from './pages/OpiniPage'
import ProfilPage from './pages/ProfilPage'
import LiteraturPage from './pages/LiteraturPage'
import KontakPage from './pages/KontakPage'
import ArtikelDetailPage from './pages/ArtikelDetailPage'
import CmsArtikelPage from './pages/CmsArtikelPage'
import CmsLiteraturPage from './pages/CmsLiteraturPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="pawarta" element={<PawartaPage />} />
          <Route path="pawarta/:slug" element={<ArtikelDetailPage />} />
          <Route path="opini" element={<OpiniPage />} />
          <Route path="opini/:slug" element={<ArtikelDetailPage category="Opini" />} />
          <Route path="profil" element={<ProfilPage />} />
          <Route path="literatur" element={<LiteraturPage />} />
          <Route path="kontak" element={<KontakPage />} />
        </Route>
        <Route path="cms" element={<CmsLayout />}>
          <Route index element={<Navigate to="artikel" replace />} />
          <Route path="artikel" element={<CmsArtikelPage />} />
          <Route path="literatur" element={<CmsLiteraturPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
