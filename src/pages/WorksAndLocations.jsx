import { useState } from 'react'
import { ArrowUpRight, Compass, MapPin, MessageCircle, X } from 'lucide-react'
import { PageIntro, Reveal, SectionHeading } from '../components/UI'
import { COMPLETED_WORKS, LOCATIONS, WORKS_SERVICES } from '../data'
import { useStore } from '../store'

export default function WorksAndLocations() {
  const { whatsappUrl } = useStore()
  const [locality, setLocality] = useState('')
  const [selectedWork, setSelectedWork] = useState(null)

  const handleCheck = (e) => {
    e.preventDefault()
    const target = locality.trim() || 'my preferred locality'
    window.open(
      whatsappUrl(
        `Hello Majin Tea, please check territory availability and suggest the best outlet format for ${target}.`
      ),
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <>
      <PageIntro
        eyebrow="Our Works & Locations"
        title={
          <>
            Turnkey outlets crafted to <em>draw daily crowds.</em>
          </>
        }
        description="Inspect our completed signage, counter fabrication, café interiors, and expanding footprint across Telangana & Andhra Pradesh."
        image="https://images.unsplash.com/photo-1749871615234-98bff62995ba?auto=format&fit=crop&w=1000&q=80"
        imageAlt="Warm Majin Tea cafe interior"
      />

      <section className="section">
        <SectionHeading
          eyebrow="Outlet Showcase"
          title={
            <>
              Completed works &amp; <em>branding craftsmanship.</em>
            </>
          }
          text="Click any showcase card below to inspect setup details, branding boards, and counter layout up close."
        />

        <div className="grid-2" style={{ marginTop: 32, marginBottom: 44 }}>
          {COMPLETED_WORKS.map((work, i) => (
            <Reveal key={work.id} delay={i * 0.06}>
              <button
                type="button"
                className="works-card works-card-btn"
                onClick={() => setSelectedWork(work)}
                aria-label={`Inspect ${work.title}`}
              >
                <img src={work.image} alt={work.title} loading="lazy" />
                <span className="works-zoom-pill">
                  <ArrowUpRight size={16} />
                </span>
                <div className="works-overlay">
                  <span>{work.tag}</span>
                  <h3>{work.title}</h3>
                  <p>{work.note}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <div className="grid-4">
          {WORKS_SERVICES.map((svc, i) => (
            <Reveal key={svc.step} delay={i * 0.06}>
              <div className="surface-card" style={{ height: '100%' }}>
                <div className="icon-badge">
                  <strong style={{ fontFamily: 'var(--serif)', fontSize: 18 }}>{svc.step}</strong>
                </div>
                <h3>{svc.title}</h3>
                <p>{svc.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-cream">
        <div className="section">
          <SectionHeading
            eyebrow="Active Hubs & Expansion Zones"
            title={
              <>
                Where we brew today &amp; <em>territories open next.</em>
              </>
            }
          />

          <div className="territory-box" style={{ marginTop: 28 }}>
            <div style={{ maxWidth: 460 }}>
              <span className="eyebrow eyebrow-light" style={{ marginBottom: 6 }}>
                <span /> Area Availability Check
              </span>
              <h3 style={{ fontFamily: 'var(--serif)', fontSize: 26, margin: '0 0 6px' }}>
                Verify your area before locking a shop
              </h3>
              <p style={{ margin: 0, fontSize: 13, color: 'rgba(251,244,232,0.75)' }}>
                Send your city, highway junction, or college-road landmark directly to our expansion desk.
              </p>
            </div>
            <form className="territory-form" onSubmit={handleCheck}>
              <input
                type="text"
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                placeholder="Enter your city, area, or pin code..."
                aria-label="Enter city or pin code"
              />
              <button type="submit" className="button button-cream">
                <Compass size={16} /> Check Territory
              </button>
            </form>
          </div>

          <div className="grid-3">
            {LOCATIONS.map((loc, i) => (
              <Reveal key={loc.id} delay={i * 0.05}>
                <div className="location-card" style={{ height: '100%' }}>
                  <span
                    className={`status-chip ${
                      loc.status.includes('Operating') || loc.status.includes('Open')
                        ? 'status-open'
                        : 'status-soon'
                    }`}
                  >
                    <MapPin size={12} /> {loc.status}
                  </span>
                  <h3 style={{ fontFamily: 'var(--serif)', fontSize: 22, margin: 0, color: 'var(--roast)' }}>
                    {loc.city}
                  </h3>
                  <strong style={{ fontSize: 12, color: 'var(--jaggery-deep)' }}>{loc.format}</strong>
                  <p style={{ margin: 0, fontSize: 13.5, color: 'var(--muted)', flex: 1 }}>{loc.highlight}</p>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingTop: 10,
                      borderTop: '1px solid var(--line)',
                      fontSize: 12,
                    }}
                  >
                    <span>{loc.hours}</span>
                    <a
                      href={whatsappUrl(
                        `Hello Majin Tea, I want details / tasting appointment for ${loc.city}.`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="mini-wa-btn"
                    >
                      <MessageCircle size={13} /> Enquire
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {selectedWork && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selectedWork.title}
          onClick={() => setSelectedWork(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setSelectedWork(null)}
            aria-label="Close preview"
          >
            <X size={22} />
          </button>
          <img
            src={selectedWork.image}
            alt={selectedWork.title}
            onClick={(e) => e.stopPropagation()}
          />
          <div className="lightbox-caption">
            <small>{selectedWork.tag}</small>
            <strong>{selectedWork.title}</strong>
            <p>{selectedWork.note}</p>
          </div>
        </div>
      )}
    </>
  )
}
