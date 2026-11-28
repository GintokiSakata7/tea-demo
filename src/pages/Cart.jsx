import { useState } from 'react'
import { MessageCircle, ShoppingBag, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageIntro } from '../components/UI'
import { DISPLAY_PHONE } from '../data'
import { useStore } from '../store'

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, clearCart, whatsappUrl } = useStore()
  const [name, setName] = useState('')
  const [city, setCity] = useState('')
  const [model, setModel] = useState('Signature Majin Parlour (₹4.75L)')
  const [notes, setNotes] = useState('')

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault()
    const itemLines = cart.length
      ? cart.map((item) => `• ${item.name} (${item.price}) x ${item.quantity}`).join('\n')
      : '• General Franchise & Tasting Kit Enquiry'

    const message = `Hello Majin Tea! Here is my Franchise / Supply Enquiry:\n\nName: ${
      name || 'Prospective Partner'
    }\nPreferred City / Area: ${city || 'Not specified'}\nPreferred Format: ${model}\n\nSelected Items:\n${itemLines}\n\nNotes: ${
      notes || 'Please share pricing sheet and next steps.'
    }`

    window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <PageIntro
        eyebrow="Enquiry Basket"
        title={
          <>
            Send your selected items directly to <em>WhatsApp.</em>
          </>
        }
        description={`Review your chosen flavours, tasting kits, or bulk supply items and forward everything cleanly to ${DISPLAY_PHONE}.`}
      />

      <section className="section">
        {cart.length === 0 ? (
          <div className="surface-card" style={{ textAlign: 'center', maxWidth: 620, margin: 'auto' }}>
            <ShoppingBag size={36} color="#9C5914" style={{ margin: '0 auto 12px' }} />
            <h3>Your enquiry basket is empty</h3>
            <p style={{ marginBottom: 20 }}>
              Browse our Bellam Tea flavours, ₹999 Founder Tasting Kit, or raw-material packs and click + to add them here, or submit a direct franchise enquiry below.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 12 }}>
              <Link to="/products" className="button button-dark">
                Browse Menu &amp; Supply
              </Link>
              <Link to="/contact" className="button button-outline">
                Book Tasting Directly
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <h3 style={{ fontFamily: 'var(--serif)', fontSize: 26, margin: 0 }}>
                  Selected Items ({cart.length})
                </h3>
                <button
                  type="button"
                  onClick={clearCart}
                  style={{
                    background: 'transparent',
                    border: 0,
                    color: 'var(--muted)',
                    cursor: 'pointer',
                    textDecoration: 'underline',
                  }}
                >
                  Clear all
                </button>
              </div>

              {cart.map((item) => (
                <div key={item.id} className="cart-row">
                  <img src={item.image} alt={item.name} />
                  <div>
                    <strong style={{ display: 'block', fontSize: 16 }}>{item.name}</strong>
                    <span style={{ fontSize: 12, color: 'var(--muted)' }}>
                      {item.price} · {item.unit}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <button
                      type="button"
                      className="round-action"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <strong style={{ minWidth: 24, textAlign: 'center' }}>{item.quantity}</strong>
                    <button
                      type="button"
                      className="round-action"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${item.name}`}
                    style={{ border: 0, background: 'transparent', color: 'var(--muted)', cursor: 'pointer' }}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>

            <form className="form-card" onSubmit={handleWhatsAppSubmit}>
              <h3 style={{ fontFamily: 'var(--serif)', fontSize: 26, margin: '0 0 18px' }}>
                Forward Basket on WhatsApp
              </h3>
              <div className="field">
                <label htmlFor="basket-name">Your Full Name</label>
                <input
                  id="basket-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Suresh Reddy"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="basket-city">City / Target Locality</label>
                <input
                  id="basket-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. KPHB Hyderabad / Vijayawada"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="basket-model">Franchise Format of Interest</label>
                <select id="basket-model" value={model} onChange={(e) => setModel(e.target.value)}>
                  <option>Express Bellam Kiosk (₹2.95L)</option>
                  <option>Signature Majin Parlour (₹4.75L)</option>
                  <option>Heritage Café Lounge (₹7.90L)</option>
                  <option>Existing Partner Raw-Material Reorder</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="basket-notes">Notes or Questions</label>
                <textarea
                  id="basket-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any shop size or launch timeline details..."
                />
              </div>
              <button type="submit" className="button button-leaf" style={{ width: '100%' }}>
                <MessageCircle size={17} /> Send Basket to {DISPLAY_PHONE}
              </button>
            </form>
          </div>
        )}
      </section>
    </>
  )
}
