import { useState } from 'react'
import { Search, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageIntro, ProductCard, WhatsAppButton } from '../components/UI'
import { HERO_POUR_IMAGE, MENU_PRODUCTS, PRODUCT_CATEGORIES } from '../data'
import { useStore } from '../store'

export default function Products() {
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const { cart } = useStore()

  const filtered = MENU_PRODUCTS.filter((item) => {
    const matchesCat = category === 'All' || item.category === category
    const matchesQuery =
      !search.trim() ||
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase())
    return matchesCat && matchesQuery
  })

  return (
    <>
      <PageIntro
        eyebrow="Menu, Flavours & Supply"
        title={
          <>
            Pure Bellam Teas, Coffee, <em>Milks &amp; Kits.</em>
          </>
        }
        description="Explore our complete consumer beverage menu with indicative cup pricing plus B2B raw-material supply packs and the ₹999 Founder Tasting Kit. Add items to your Enquiry Basket or chat on WhatsApp."
        image={HERO_POUR_IMAGE}
        imageAlt="Pouring hot golden bellam tea into glass"
      />

      <section className="section">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 16,
            marginBottom: 26,
          }}
        >
          <div className="filter-pills" style={{ marginBottom: 0 }}>
            {PRODUCT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '9px 14px',
                borderRadius: 999,
                border: '1px solid var(--line)',
                background: 'var(--paper)',
              }}
            >
              <Search size={15} color="#705F52" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tea, coffee, jaggery..."
                style={{ border: 0, outline: 'none', background: 'transparent', minWidth: 180 }}
                aria-label="Search Majin Tea menu and supply items"
              />
            </div>

            {cart.length > 0 && (
              <Link to="/cart" className="button button-gold">
                <ShoppingBag size={15} /> View Basket ({cart.reduce((s, i) => s + i.quantity, 0)})
              </Link>
            )}
          </div>
        </div>

        <div className="grid-4">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="surface-card" style={{ textAlign: 'center', marginTop: 24 }}>
            <h3>No matching flavours or supply packs found.</h3>
            <p style={{ marginBottom: 16 }}>
              Want custom menu flavours or regional beverage additions for your franchise? Ask us directly on WhatsApp.
            </p>
            <WhatsAppButton message="Hello Majin Tea, I have a question about custom flavours or B2B product pricing." />
          </div>
        )}
      </section>
    </>
  )
}
