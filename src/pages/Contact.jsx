import { useState } from 'react'
import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react'
import { PageIntro, WhatsAppButton } from '../components/UI'
import { DISPLAY_PHONE, HQ_CITY, WHATSAPP_NUMBER } from '../data'
import { useStore } from '../store'

export default function Contact() {
  const { whatsappUrl } = useStore()
  const [form, setForm] = useState({
    name: '',
    phone: '',
    city: '',
    format: 'Signature Majin Parlour (₹4.75L)',
    message: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    const msg = `Hello Majin Tea Franchise Desk,\n\nName: ${form.name}\nPhone: ${form.phone}\nTarget City/Area: ${form.city}\nInterested Format: ${form.format}\nMessage: ${
      form.message || 'I would like to schedule a tasting & franchise briefing.'
    }`
    window.open(whatsappUrl(msg), '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <PageIntro
        eyebrow="Contact & Tasting Visit"
        title={
          <>
            Speak directly with the <em>Majin Tea desk.</em>
          </>
        }
        description="Book a live Thati Bellam Tea & Filter Coffee tasting session, submit a shop photo for footfall advice, or request our franchise investment kit."
        image="https://images.pexels.com/photos/20270270/pexels-photo-20270270.jpeg?auto=compress&dpr=1&h=1200&w=1000"
        imageAlt="Kulhad Thati Bellam chai with cardamom and saffron"
      />

      <section className="section">
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div style={{ display: 'grid', gap: 18 }}>
            <div className="surface-card">
              <div className="icon-badge">
                <MessageCircle size={20} />
              </div>
              <h3>Direct WhatsApp Franchise Desk</h3>
              <p style={{ marginBottom: 14 }}>
                Fastest response for franchise kits, territory verification, tasting slots, and B2B raw-material supply orders.
              </p>
              <WhatsAppButton
                variant="leaf"
                message="Hello Majin Tea, I would like to book a tasting session and review franchise pricing."
              >
                WhatsApp · {DISPLAY_PHONE}
              </WhatsAppButton>
            </div>

            <div className="surface-card">
              <div className="icon-badge">
                <Phone size={20} />
              </div>
              <h3>Call &amp; Tasting Lounge Hours</h3>
              <p style={{ marginBottom: 8 }}>
                Phone: <a href={`tel:+${WHATSAPP_NUMBER}`} style={{ fontWeight: 700, color: 'var(--roast)' }}>{DISPLAY_PHONE}</a>
              </p>
              <p style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <MapPin size={15} color="#9C5914" /> {HQ_CITY}
              </p>
              <p style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Clock size={15} color="#9C5914" /> Daily: 7:00 AM – 9:30 PM
              </p>
            </div>
          </div>

          <form className="form-card" onSubmit={handleSubmit}>
            <h3 style={{ fontFamily: 'var(--serif)', fontSize: 28, margin: '0 0 18px' }}>
              Request Franchise Callback &amp; Tasting
            </h3>

            <div className="field">
              <label htmlFor="c-name">Your Name</label>
              <input
                id="c-name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Enter your name"
              />
            </div>

            <div className="field">
              <label htmlFor="c-phone">Phone / WhatsApp Number</label>
              <input
                id="c-phone"
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 9XXXXXXXXX"
              />
            </div>

            <div className="field">
              <label htmlFor="c-city">Proposed City &amp; Locality</label>
              <input
                id="c-city"
                type="text"
                required
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                placeholder="e.g. Ameerpet Hyderabad / Nellore"
              />
            </div>

            <div className="field">
              <label htmlFor="c-format">Preferred Franchise Model</label>
              <select
                id="c-format"
                value={form.format}
                onChange={(e) => setForm({ ...form, format: e.target.value })}
              >
                <option>Express Bellam Kiosk (₹2.95L)</option>
                <option>Signature Majin Parlour (₹4.75L)</option>
                <option>Heritage Café Lounge (₹7.90L)</option>
                <option>Order ₹999 Tasting Sample Kit First</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="c-msg">Your Question or Shop Details</label>
              <textarea
                id="c-msg"
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Do you already have a shop space, or need location evaluation support?"
              />
            </div>

            <button type="submit" className="button button-dark" style={{ width: '100%' }}>
              <MessageCircle size={17} /> Send Enquiry on WhatsApp
            </button>
          </form>
        </div>
      </section>
    </>
  )
}
