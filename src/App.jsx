import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Layout from './components/Layout'
import Home from './pages/Home'
import Franchise from './pages/Franchise'
import Products from './pages/Products'
import WorksAndLocations from './pages/WorksAndLocations'
import MembersAndAbout from './pages/MembersAndAbout'
import Cart from './pages/Cart'
import Contact from './pages/Contact'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function NotFound() {
  return (
    <section className="section" style={{ textAlign: 'center', minHeight: '55vh', display: 'grid', placeItems: 'center' }}>
      <div>
        <span className="eyebrow" style={{ justifyContent: 'center' }}>
          <span /> 404
        </span>
        <h2 style={{ fontFamily: 'var(--serif)', fontSize: 40, margin: '0 0 12px' }}>
          This page cooled down.
        </h2>
        <p style={{ color: 'var(--muted)', marginBottom: 24 }}>
          Let&apos;s bring you back to our freshly brewed Bellam Tea showcase.
        </p>
        <Link to="/" className="button button-dark">
          Back Home <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/franchise" element={<Franchise />} />
          <Route path="/products" element={<Products />} />
          <Route path="/locations" element={<WorksAndLocations />} />
          <Route path="/members" element={<MembersAndAbout />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </>
  )
}
