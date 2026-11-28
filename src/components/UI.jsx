import { motion } from 'framer-motion'
import { ArrowUpRight, MessageCircle, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { DISPLAY_PHONE, WHATSAPP_NUMBER } from '../data'
import { useStore } from '../store'

export function Reveal({ children, className = '', delay = 0, y = 22 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Eyebrow({ children, light = false }) {
  return (
    <div className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>
      <span />
      {children}
    </div>
  )
}

export function SectionHeading({ eyebrow, title, text, centered = false, light = false }) {
  return (
    <div className={`section-heading ${centered ? 'centered' : ''} ${light ? 'on-dark' : ''}`}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

export function ButtonLink({ to, children, variant = 'dark', className = '', ...props }) {
  return (
    <Link to={to} className={`button button-${variant} ${className}`} {...props}>
      {children}
      <ArrowUpRight size={16} />
    </Link>
  )
}

export function WhatsAppButton({
  children = 'Chat on WhatsApp',
  message = 'Hello Majin Tea, I would like details about your Bellam Tea franchise and products.',
  variant = 'leaf',
  className = '',
  style,
}) {
  const { whatsappUrl } = useStore()
  return (
    <a
      className={`button button-${variant} ${className}`}
      style={style}
      href={whatsappUrl(message)}
      target="_blank"
      rel="noreferrer"
    >
      <MessageCircle size={17} />
      {children}
      <ArrowUpRight size={15} />
    </a>
  )
}

export function TeaEmblem({ inverse = false }) {
  return (
    <span className={`tea-mark ${inverse ? 'inverse' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 52 52" width="24" height="24" fill="none">
        <path d="M17 29V20h18v9" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 20l2-5h8l2 5M23 15l3-5 3 5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 32h28l-4 11H16l-4-11Z" fill="#C67C28" fillOpacity="0.55" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round" />
        <path d="M18 35c-2-4 2-5 0-8M26 35c-2-4 2-5 0-8M34 35c-2-4 2-5 0-8" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      </svg>
    </span>
  )
}

export function ProductCard({ product, index = 0 }) {
  const { addToCart, whatsappUrl } = useStore()
  return (
    <Reveal delay={Math.min(index % 4, 3) * 0.06}>
      <article className="product-card">
        <div className="product-image">
          <img src={product.image} alt={product.name} loading="lazy" />
          <span className="image-label">{product.tag || product.category}</span>
          <span className="price-pill">{product.price}</span>
        </div>
        <div className="product-card-body">
          <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--jaggery-deep)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            {product.category} · {product.unit}
          </span>
          <h3 className="product-name">{product.name}</h3>
          <p className="product-desc">{product.description}</p>
          <div className="product-card-actions">
            <a
              className="mini-wa-btn"
              href={whatsappUrl(
                `Hello Majin Tea, I am interested in "${product.name}" (${product.price} · ${product.unit}). Please share details.`
              )}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={14} /> Enquire Now
            </a>
            <button
              type="button"
              className="round-action"
              onClick={() => addToCart(product)}
              title="Add to Enquiry Basket"
              aria-label={`Add ${product.name} to franchise enquiry basket`}
            >
              <Plus size={16} />
            </button>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export function PageIntro({ eyebrow, title, description, image, imageAlt }) {
  return (
    <section className="page-intro">
      <div className="page-intro-inner">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        {image && (
          <div className="page-intro-media">
            <img src={image} alt={imageAlt || eyebrow} />
          </div>
        )}
      </div>
    </section>
  )
}

export function WhatsAppFloat() {
  const { whatsappUrl } = useStore()
  return (
    <a
      className="whatsapp-float"
      href={whatsappUrl('Hello Majin Tea, I want to enquire about your Thati Bellam Tea franchise & products.')}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Majin Tea on WhatsApp"
    >
      <MessageCircle size={20} />
      <span>WhatsApp · {DISPLAY_PHONE}</span>
    </a>
  )
}

export function Toast() {
  const { toast } = useStore()
  return (
    <div className={`toast ${toast ? 'visible' : ''}`} role="status" aria-live="polite">
      {toast}
    </div>
  )
}

export function PhoneLink() {
  return <a href={`tel:+${WHATSAPP_NUMBER}`}>{DISPLAY_PHONE}</a>
}
