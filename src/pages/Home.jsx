import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  Award,
  Check,
  Coffee,
  Compass,
  Flame,
  Leaf,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Store,
  Users,
} from 'lucide-react'
import {
  COMPLETED_WORKS,
  DISPLAY_PHONE,
  FRANCHISE_TIERS,
  HERO_IMAGE,
  LAUNCH_TIMELINE,
  LOCATIONS,
  MEMBER_SERVICES,
  MENU_PRODUCTS,
  PARTNER_TRUST_QUOTES,
  PRODUCT_CATEGORIES,
  TEAM_MEMBERS,
  WORKS_SERVICES,
} from '../data'
import { useStore } from '../store'
import RoiCalculator from '../components/RoiCalculator'
import SteamOverlay from '../components/SteamOverlay'
import TeaPourShowcase from '../components/TeaPourShowcase'
import { SpiceEmberCanvas } from '../components/WebGLSmokeCanvas'
import { ButtonLink, Eyebrow, ProductCard, Reveal, SectionHeading, WhatsAppButton } from '../components/UI'

export default function Home() {
  const { whatsappUrl } = useStore()
  const [activeCategory, setActiveCategory] = useState('All')
  const [cityQuery, setCityQuery] = useState('')
  const heroRef = useRef(null)
  const heroVideoRef = useRef(null)
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const heroImgScale = useTransform(heroScroll, [0, 1], [1.01, 1.09])
  const heroImgY = useTransform(heroScroll, [0, 1], [0, 28])

  useEffect(() => {
    const heroEl = heroRef.current
    const vid = heroVideoRef.current
    if (!heroEl || !vid) return undefined
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          const p = vid.play()
          if (p && typeof p.catch === 'function') p.catch(() => {})
        } else if (!vid.paused) {
          vid.pause()
        }
      },
      { threshold: 0.05 }
    )
    io.observe(heroEl)
    return () => io.disconnect()
  }, [])

  const visibleProducts =
    activeCategory === 'All'
      ? MENU_PRODUCTS.slice(0, 8)
      : MENU_PRODUCTS.filter((item) => item.category === activeCategory)

  const handleTerritoryCheck = (e) => {
    e.preventDefault()
    const area = cityQuery.trim() || 'my area'
    const msg = `Hello Majin Tea, I want to check franchise territory availability in ${area} and request your setup pricing.`
    window.open(whatsappUrl(msg), '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      {/* Hero Section */}
      <section className="home-hero-band" ref={heroRef}>
        <div className="hero-ambient-ring hero-ambient-ring-1" aria-hidden="true" />
        <div className="hero-ambient-ring hero-ambient-ring-2" aria-hidden="true" />
        <div className="home-hero">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-kicker">
              <Sparkles size={14} /> 100% Pure Thati Bellam · Zero White Sugar
            </div>
            <h1>
              Traditional <em>Bellam Tea</em> built into a trusted business.
            </h1>
            <p>
              Start your own high-footfall <strong>Majin Tea</strong> parlour or kiosk with turnkey outlet branding, pure farm-sourced palm jaggery supply, calibrated recipes, and direct hand-holding from Day 1.
            </p>
            <div className="hero-actions">
              <ButtonLink to="/franchise">
                <span className="desktop-only-inline">Explore </span>Franchise Plans
              </ButtonLink>
              <WhatsAppButton
                variant="leaf"
                message="Hello Majin Tea, I am interested in starting a Bellam Tea franchise. Please share pricing & details."
              >
                WhatsApp<span className="desktop-only-inline"> · {DISPLAY_PHONE}</span>
              </WhatsAppButton>
            </div>

            <div className="hero-trust-pills">
              <div className="hero-trust-pill">
                <strong>14–21 Days</strong>
                <span>Turnkey Setup &amp; Launch</span>
              </div>
              <div className="hero-trust-pill">
                <strong>Zero Chef</strong>
                <span>Standardized Brew SOP</span>
              </div>
              <div className="hero-trust-pill">
                <strong>Direct Supply</strong>
                <span>Pure Thati Bellam &amp; Tea</span>
              </div>
            </div>

            <Link to="/products" className="hero-mobile-menu-link">
              <span>
                <strong>4-Pillar Menu</strong> · Coffee · Tea · Health Milk · Shakes
              </span>
              <em>Pricing →</em>
            </Link>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, y: 26, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-visual-aura" aria-hidden="true" />
            <div className="hero-image-card hero-cinema-card">
              <div className="hero-amber-bloom" aria-hidden="true" />
              <motion.div
                className="hero-video-wrap"
                style={{ scale: heroImgScale, y: heroImgY }}
              >
                <video
                  ref={heroVideoRef}
                  src="https://assets.mixkit.co/videos/9369/9369-720.mp4"
                  poster={HERO_IMAGE}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  aria-label="Slow-motion golden Thati Bellam tea pouring into a crystal glass with rising steam"
                />
              </motion.div>
              <div className="hero-image-shade" />
              <SpiceEmberCanvas count={12} />
              <SteamOverlay top="10%" left="50%" width={260} height={240} intensity={1.05} />
              <div className="hero-sign-tag">
                <motion.span
                  style={{ display: 'inline-flex' }}
                  animate={{ scale: [1, 1.25, 1] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Flame size={13} color="#E3A84B" />
                </motion.span>
                Freshly Simmered · Palm Jaggery Sweetened
              </div>
              <div className="hero-stamp" aria-hidden="true">
                <span>THE</span>
                <strong>BELLAM<br />MOMENT</strong>
                <i>✳</i>
              </div>
              <div className="hero-bottom-badge hero-bottom-badge-safe">
                <div>
                  <strong>Coffee · Tea · Health Milk · Shakes</strong>
                  <small>Complete 4-pillar menu engineered for morning-to-night footfall</small>
                </div>
                <Link to="/products" className="mini-wa-btn" style={{ whiteSpace: 'nowrap' }}>
                  View Pricing
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Arogya Wellness & Trust Strip */}
      <section className="trust-strip">
        <div className="trust-inner">
          <motion.span whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
            <Leaf size={17} /> 100% Natural Palm Jaggery
          </motion.span>
          <motion.span whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
            <Store size={17} /> Complete Board &amp; Counter Setup
          </motion.span>
          <motion.span whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
            <ShieldCheck size={17} /> Site Audit Before Lease Signing
          </motion.span>
          <motion.span whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
            <Coffee size={17} /> Consistent Cup Taste Every Shift
          </motion.span>
        </div>
      </section>

      {/* Signature Scroll-Driven Kettle-to-Glass Tea Pouring Sequence */}
      <TeaPourShowcase />

      <div className="heritage-trim" />

      {/* Works & Franchise Services Section */}
      <section className="section">
        <div className="section-topline">
          <SectionHeading
            eyebrow="Our Works & Franchise Services"
            title={
              <>
                Everything a new founder needs to launch <em>with confidence.</em>
              </>
            }
            text="Starting a tea business shouldn't mean guessing equipment, signboards, or jaggery suppliers. Our team handles the heavy lifting end-to-end."
          />
          <ButtonLink to="/locations" variant="outline">
            See Completed Works
          </ButtonLink>
        </div>

        <div className="grid-4" style={{ marginBottom: 42 }}>
          {WORKS_SERVICES.map((item, i) => (
            <Reveal key={item.step} delay={i * 0.06}>
              <div className="surface-card" style={{ height: '100%' }}>
                <div className="icon-badge">
                  <strong style={{ fontFamily: 'var(--serif)', fontSize: 18 }}>{item.step}</strong>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="intro-grid" style={{ marginTop: 56 }}>
          <Reveal>
            <div className="intro-image-wrap">
              <img
                src="https://images.pexels.com/photos/20270270/pexels-photo-20270270.jpeg?auto=compress&dpr=1&h=1500&w=1100"
                alt="Traditional kulhad Bellam chai with fresh ginger, saffron and green cardamom"
                loading="lazy"
              />
              <div className="image-note">
                <span>01 / THE ROOTS</span>
                <strong>
                  Simple ingredients.
                  <br />A trusted outlet model.
                </strong>
              </div>
              <div className="intro-image-outline" aria-hidden="true" />
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="intro-copy">
              <SectionHeading
                eyebrow="A taste to build a business on"
                title={
                  <>
                    Bellam at heart.
                    <br />
                    <em>People at the centre.</em>
                  </>
                }
                text="Majin Tea brings together traditional Thati Bellam brewing, hygienic turnkey counters, illuminated heritage signboards, and centralized spice & jaggery supply — so every first-time partner opens with clarity and steady daily footfall."
              />
              <div className="intro-mini-stats">
                <div>
                  <strong>14–21d</strong>
                  <span>
                    Turnkey branding,
                    <br />
                    setup &amp; training
                  </span>
                </div>
                <div>
                  <strong>100%</strong>
                  <span>
                    Pure palm jaggery,
                    <br />
                    zero white sugar
                  </span>
                </div>
              </div>
              <div className="intro-actions">
                <ButtonLink to="/locations">Explore Works &amp; Outlets</ButtonLink>
                <WhatsAppButton
                  variant="outline"
                  message="Hello Majin Tea, I would like to see outlet layout examples and discuss starting a franchise."
                >
                  Request Setup Photos
                </WhatsAppButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Menu Flavours, Products & Pricing */}
      <section className="section-cream">
        <div className="section">
          <div className="section-topline">
            <SectionHeading
              eyebrow="Products, Flavours & Pricing"
              title={
                <>
                  Signature Bellam blends &amp; <em>partner supply kits.</em>
                </>
              }
              text="Transparent retail cup pricing built for everyday neighbourhood repeat visits, plus tasting kits and bulk raw-material packs for franchise partners."
            />
            <ButtonLink to="/products" variant="dark">
              Full Menu &amp; Supply Catalog
            </ButtonLink>
          </div>

          <div className="filter-pills" role="tablist" aria-label="Filter menu products">
            {PRODUCT_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-pill ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid-4">
            {visibleProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Franchise Pricing Models & ROI Estimator */}
      <section className="section">
        <div className="section-topline">
          <SectionHeading
            eyebrow="Transparent Franchise Pricing"
            title={
              <>
                Choose a format sized for your <em>street &amp; budget.</em>
              </>
            }
            text="Clear turnkey setup pricing covering branding boards, brewing units, initial stock, and hands-on staff training."
          />
          <WhatsAppButton
            variant="outline"
            message="Hello Majin Tea, please share the PDF cost breakdown for Express Kiosk, Signature Parlour, and Heritage Lounge."
          >
            Request Cost Sheet
          </WhatsAppButton>
        </div>

        <div className="grid-3" style={{ marginBottom: 56 }}>
          {FRANCHISE_TIERS.map((tier, i) => (
            <Reveal key={tier.id} delay={i * 0.08}>
              <article className={`tier-card ${tier.featured ? 'featured' : ''}`}>
                <span className="tier-badge">{tier.badge}</span>
                <h3>{tier.name}</h3>
                <div className="tier-price">{tier.investment}</div>
                <div className="tier-meta">
                  {tier.area} · {tier.roiWindow}
                </div>
                <ul className="tier-list">
                  {tier.includes.map((point) => (
                    <li key={point}>
                      <Check size={16} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappUrl(
                    `Hello Majin Tea, I want full details and floor plan for the "${tier.name}" (${tier.investment}) franchise model.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className={`button ${tier.featured ? 'button-cream' : 'button-dark'}`}
                >
                  <MessageCircle size={16} /> Enquire This Model
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <RoiCalculator />
      </section>

      {/* 21-Day Trust Roadmap */}
      <section className="section-dark">
        <div className="heritage-trim" />
        <div className="section-dark-inner">
          <SectionHeading
            light
            centered
            eyebrow="Step-by-Step Launch"
            title={
              <>
                From first WhatsApp chat to <em>grand opening in 21 days.</em>
              </>
            }
            text="New to hospitality? Our structured onboarding removes uncertainty at every milestone."
          />
          <div className="grid-4" style={{ marginTop: 42 }}>
            {LAUNCH_TIMELINE.map((step, i) => (
              <Reveal key={step.day} delay={i * 0.08}>
                <div
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(227,168,75,0.28)',
                    borderRadius: 20,
                    padding: 24,
                    height: '100%',
                  }}
                >
                  <span style={{ color: 'var(--gold)', fontWeight: 700, fontSize: 12, letterSpacing: '0.1em' }}>
                    {step.day}
                  </span>
                  <h3 style={{ fontFamily: 'var(--serif)', fontSize: 22, margin: '8px 0 10px', color: 'var(--cream)' }}>
                    {step.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: 13.5, color: 'rgba(251,244,232,0.75)' }}>{step.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Locations & Territory Availability */}
      <section className="section">
        <div className="section-topline">
          <SectionHeading
            eyebrow="Locations & Expansion Network"
            title={
              <>
                Taste at our hubs. <em>Reserve your town.</em>
              </>
            }
            text="Visit an operating Majin Tea counter in person, sample our pure Thati Bellam brews, and check protected territory openings."
          />
          <ButtonLink to="/locations" variant="outline">
            All Locations &amp; Works
          </ButtonLink>
        </div>

        <div className="territory-box">
          <div style={{ maxWidth: 460 }}>
            <span className="eyebrow eyebrow-light" style={{ marginBottom: 8 }}>
              <span /> Live Territory Check
            </span>
            <h3 style={{ fontFamily: 'var(--serif)', fontSize: 28, margin: '0 0 6px' }}>
              Check if your street or city is open
            </h3>
            <p style={{ margin: 0, fontSize: 13.5, color: 'rgba(251,244,232,0.76)' }}>
              Enter your town, neighbourhood, or pin code to confirm territory availability directly on WhatsApp.
            </p>
          </div>
          <form className="territory-form" onSubmit={handleTerritoryCheck}>
            <input
              type="text"
              value={cityQuery}
              onChange={(e) => setCityQuery(e.target.value)}
              placeholder="e.g. Miyapur Hyderabad, Tirupati, Karimnagar..."
              aria-label="Enter city or locality to check franchise territory availability"
            />
            <button type="submit" className="button button-cream">
              <Compass size={16} /> Check on WhatsApp
            </button>
          </form>
        </div>

        <div className="grid-3">
          {LOCATIONS.slice(0, 3).map((loc, i) => (
            <Reveal key={loc.id} delay={i * 0.06}>
              <div className="location-card" style={{ height: '100%' }}>
                <span className={`status-chip ${loc.status.includes('Open') || loc.status.includes('Operating') ? 'status-open' : 'status-soon'}`}>
                  <MapPin size={12} /> {loc.status}
                </span>
                <h3 style={{ fontFamily: 'var(--serif)', fontSize: 22, margin: 0, color: 'var(--roast)' }}>
                  {loc.city}
                </h3>
                <strong style={{ fontSize: 12, color: 'var(--jaggery-deep)' }}>{loc.format}</strong>
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--muted)', flex: 1 }}>{loc.highlight}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 10, borderTop: '1px solid var(--line)', fontSize: 12 }}>
                  <span>{loc.hours}</span>
                  <a
                    href={whatsappUrl(`Hello Majin Tea, I would like to visit or enquire about the ${loc.city} location.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="mini-wa-btn"
                  >
                    <MessageCircle size={13} /> Connect
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Members Services & Partner Trust */}
      <section className="section-cream">
        <div className="section">
          <div className="section-topline">
            <SectionHeading
              eyebrow="Members & Partner Services"
              title={
                <>
                  Real people &amp; ongoing <em>partner support.</em>
                </>
              }
              text="Whether you are evaluating your first tea outlet or reordering weekly palm jaggery stock, our dedicated member support team stands behind every cup."
            />
            <ButtonLink to="/members" variant="dark">
              Meet Team &amp; Member Desk
            </ButtonLink>
          </div>

          <div className="grid-4" style={{ marginBottom: 40 }}>
            {TEAM_MEMBERS.map((member, i) => (
              <Reveal key={member.name} delay={i * 0.06}>
                <div className="member-card" style={{ height: '100%' }}>
                  <div className="member-avatar">{member.initials}</div>
                  <div>
                    <h3 style={{ fontFamily: 'var(--serif)', fontSize: 21, margin: 0, color: 'var(--roast)' }}>
                      {member.name}
                    </h3>
                    <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--jaggery-deep)' }}>{member.role}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: 13, color: 'var(--muted)', flex: 1 }}>{member.bio}</p>
                  <a
                    href={whatsappUrl(member.waPrompt)}
                    target="_blank"
                    rel="noreferrer"
                    className="mini-wa-btn"
                    style={{ alignSelf: 'flex-start', marginTop: 4 }}
                  >
                    <MessageCircle size={14} /> Message Desk
                  </a>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="grid-2" style={{ marginBottom: 32 }}>
            {MEMBER_SERVICES.slice(0, 2).map((svc, i) => (
              <Reveal key={svc.title} delay={i * 0.06}>
                <div className="surface-card">
                  <div className="icon-badge">
                    <Users size={20} />
                  </div>
                  <h3>{svc.title}</h3>
                  <p style={{ marginBottom: 16 }}>{svc.desc}</p>
                  <a
                    href={whatsappUrl(svc.message)}
                    target="_blank"
                    rel="noreferrer"
                    className="text-link"
                  >
                    {svc.action}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="grid-2">
            {PARTNER_TRUST_QUOTES.map((item) => (
              <div
                key={item.author}
                style={{
                  background: 'var(--roast)',
                  color: 'var(--cream)',
                  borderRadius: 22,
                  padding: 28,
                  border: '1px solid rgba(227,168,75,0.35)',
                }}
              >
                <Award size={20} color="#E3A84B" style={{ marginBottom: 10 }} />
                <p style={{ fontFamily: 'var(--serif)', fontSize: 19, lineHeight: 1.5, margin: '0 0 14px' }}>
                  “{item.quote}”
                </p>
                <strong style={{ color: 'var(--gold)' }}>{item.author}</strong>
                <span style={{ display: 'block', fontSize: 12, color: 'rgba(251,244,232,0.72)' }}>
                  {item.outlet}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Steaming CTA Banner */}
      <section className="section">
        <div
          style={{
            position: 'relative',
            borderRadius: 28,
            padding: 'clamp(36px, 6vw, 68px)',
            background: 'radial-gradient(circle at 80% 30%, rgba(198,124,40,0.35), transparent 55%), var(--roast)',
            color: 'var(--cream)',
            border: '1.5px solid rgba(227,168,75,0.45)',
            overflow: 'hidden',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 28,
          }}
        >
          <SteamOverlay top="0%" left="84%" width={160} height={170} intensity={0.45} />
          <div style={{ maxWidth: 620, position: 'relative', zIndex: 2 }}>
            <Eyebrow light>Start Your Tea Venture</Eyebrow>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(30px, 4vw, 48px)', margin: '0 0 12px', lineHeight: 1.12 }}>
              Ready to brew pure <em>Thati Bellam Tea</em> in your city?
            </h2>
            <p style={{ margin: 0, color: 'rgba(251,244,232,0.8)', fontSize: 15 }}>
              Message our franchise desk directly on WhatsApp ({DISPLAY_PHONE}) to book a tasting session, verify territory availability, or request the full investment breakdown.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, position: 'relative', zIndex: 2 }}>
            <WhatsAppButton
              variant="cream"
              message="Hello Majin Tea, I am ready to discuss opening a Majin Tea franchise. Please guide me."
            >
              Chat on WhatsApp
            </WhatsAppButton>
            <ButtonLink to="/contact" variant="light">
              Book Tasting Form
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
