import { Suspense, lazy } from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import Home from './pages/Home'

const Academie = lazy(() => import('./pages/Academie'))
const Programmes = lazy(() => import('./pages/Programmes'))
const Installations = lazy(() => import('./pages/Installations'))
const Talents = lazy(() => import('./pages/Talents'))
const Actualites = lazy(() => import('./pages/Actualites'))
const Boutique = lazy(() => import('./pages/Boutique'))
const ProductPage = lazy(() => import('./pages/Boutique').then(m => ({ default: m.ProductPage })))
const Inscription = lazy(() => import('./pages/Inscription'))
const Partenaires = lazy(() => import('./pages/Partenaires'))
const Contact = lazy(() => import('./pages/Contact'))
const Galerie = lazy(() => import('./pages/Galerie'))

function NotFound() {
  return (
    <section className="mx-auto flex min-h-[80svh] max-w-3xl flex-col items-center justify-center px-5 text-center">
      <p className="font-display text-[10rem] leading-none text-orange">404</p>
      <p className="font-display text-4xl">Hors-jeu !</p>
      <p className="mt-3 text-ink/60">Cette page n’existe pas.</p>
      <Link to="/" className="btn btn-primary mt-8">Retour à l’accueil</Link>
    </section>
  )
}

export default function App() {
  return (
    <Layout>
      <Suspense fallback={<div className="min-h-screen" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/academie" element={<Academie />} />
          <Route path="/programmes" element={<Programmes />} />
          <Route path="/installations" element={<Installations />} />
          <Route path="/talents" element={<Talents />} />
          <Route path="/actualites" element={<Actualites />} />
          <Route path="/galerie" element={<Galerie />} />
          <Route path="/boutique" element={<Boutique />} />
          <Route path="/boutique/:id" element={<ProductPage />} />
          <Route path="/inscriptions" element={<Inscription />} />
          <Route path="/partenaires" element={<Partenaires />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Layout>
  )
}
