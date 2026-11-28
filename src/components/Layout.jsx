import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useScroll } from 'framer-motion'
import { ArrowUpRight, Menu, MessageCircle, ShoppingBag, X } from 'lucide-react'
import { BRAND_NAME, DISPLAY_PHONE, HQ_CITY, WHATSAPP_NUMBER } from '../data'
import { useStore } from '../store'
import { TeaEmblem, Toast, WhatsAppFloat } from './UI'

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Franchise & Pricing', to: '/franchise' },
  { label: 'Menu & Supply', to: '/products' },
  { label: 'Works & Locations', to: '/locations' },
  { label: 'Members & Story', to: '/members' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const { cart, whatsappUrl } = useStore()
  const location = useLocation()
  const count = cart.reduce((sum, item) => sum + (item.quantity || 1), 0)
  const close = () => setOpen(false)

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <>
      <div className="announcement" id="top">
        <span>Tradition in Taste, Wellness in Every Sip · Pure Thati Bellam Tea &amp; Coffee</span>
        <span className="announcement-right">
          <span>{HQ_CITY}</span>
          <span className="announcement-dot">◆</span>
          <a href={`tel:+${WHATSAPP_NUMBER}`}>Franchise Desk: {DISPLAY_PHONE}</a>
        </span>
      </div>
      <div className="heritage-trim heritage-trim-thin" />
      <header className="site-header">
        <div className="nav-shell">
          <Link to="/" className="brand" onClick={close}>
            <TeaEmblem />
            <span className="brand-text">
              <strong>{BRAND_NAME}</strong>
              <small>THATI BELLAM TEA &amp; FRANCHISE</small>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <Link className="nav-cart" to="/cart" aria-label="Open franchise enquiry basket">
              <ShoppingBag size={17} />
              <span>Basket</span>
              {count > 0 && <i>{count}</i>}
            </Link>
            <a
              className="nav-whatsapp"
              href={whatsappUrl('Hello Majin Tea, I would like to start a Bellam Tea franchise.')}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={15} />
              <span>Start Franchise</span>
            </a>
          </div>

          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <div className={`mobile-nav ${open ? 'mobile-nav--open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} onClick={close}>
              {item.label}
              <ArrowUpRight size={15} />
            </NavLink>
          ))}
          <Link to="/cart" onClick={close}>
            Enquiry Basket ({count}) <ShoppingBag size={15} />
          </Link>
          <Link to="/contact" onClick={close}>
            Contact &amp; Book Tasting <ArrowUpRight size={15} />
          </Link>
        </div>
      </header>
    </>
  )
}

export function Footer() {
  const { whatsappUrl } = useStore()
  return (
    <footer className="site-footer">
      <div className="heritage-trim" />
      <div className="footer-main">
        <div className="footer-brand-col">
          <Link to="/" className="brand brand-inverse" style={{ marginBottom: 14 }}>
            <TeaEmblem inverse />
            <span className="brand-text">
              <strong>{BRAND_NAME}</strong>
              <small>THATI BELLAM TEA &amp; FRANCHISE</small>
            </span>
          </Link>
          <p style={{ maxWidth: 330, fontSize: 13.5, color: 'rgba(251, 244, 232, 0.72)' }}>
            Empowering new business owners with pure palm jaggery beverages, transparent setup packages, standardized SOP training, and dependable raw-material supply.
          </p>
          <a
            href={whatsappUrl('Hello Majin Tea, please send the franchise kit and pricing brochure.')}
            target="_blank"
            rel="noreferrer"
            className="button button-cream"
            style={{ marginTop: 14 }}
          >
            <MessageCircle size={16} /> Franchise WhatsApp: {DISPLAY_PHONE}
          </a>
        </div>

        <div className="footer-col">
          <span className="footer-label">Explore</span>
          <Link to="/franchise">Franchise Models &amp; ROI</Link>
          <Link to="/products">Bellam Menu &amp; Supply</Link>
          <Link to="/locations">Works &amp; Locations</Link>
          <Link to="/members">Members &amp; Support</Link>
        </div>

        <div className="footer-col">
          <span className="footer-label">Direct Connect</span>
          <a href={`tel:+${WHATSAPP_NUMBER}`}>{DISPLAY_PHONE}</a>
          <a
            href={whatsappUrl('Hello Majin Tea, I would like to connect regarding a franchise.')}
            target="_blank"
            rel="noreferrer"
          >
            Chat on WhatsApp
          </a>
          <Link to="/cart">Your Enquiry Basket</Link>
          <Link to="/contact">Book Tasting Session</Link>
        </div>

        <div className="footer-col">
          <span className="footer-label">Promise to Founders</span>
          <p style={{ margin: 0, fontSize: 13, color: 'rgba(251, 244, 232, 0.72)' }}>
            100% unrefined palm jaggery, zero refined white sugar, site audit before lease commitment, and end-to-end opening support.
          </p>
          <span style={{ fontSize: 12, color: 'var(--gold)', marginTop: 6 }}>{HQ_CITY}</span>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Majin Tea. All rights reserved.</span>
        <span>Rooted in tradition. Made for new beginnings.</span>
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          style={{ color: 'var(--gold-soft)', fontWeight: 600 }}
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}

export default function Layout({ children }) {
  const location = useLocation()
  const { scrollYProgress } = useScroll()

  return (
    <div className="app-shell">
      <motion.div className="scroll-progress-bar" style={{ scaleX: scrollYProgress }} />
      <Header />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.main>
      </AnimatePresence>
      <Footer />
      <WhatsAppFloat />
      <Toast />
    </div>
  )
}
