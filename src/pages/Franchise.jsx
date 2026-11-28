import { BadgeCheck, Check, CheckCircle2, HelpCircle, MessageCircle } from 'lucide-react'
import RoiCalculator from '../components/RoiCalculator'
import { PageIntro, Reveal, SectionHeading, WhatsAppButton } from '../components/UI'
import {
  DISPLAY_PHONE,
  FRANCHISE_DILIGENCE_CHECKLIST,
  FRANCHISE_TIERS,
  LAUNCH_TIMELINE,
  WORKS_SERVICES,
} from '../data'
import { useStore } from '../store'

const FRANCHISE_FAQS = [
  {
    q: 'Do I need prior restaurant or chef experience?',
    a: 'No. Majin Tea supplies pre-calibrated tea blends, spice ratios, and pure palm jaggery measurements alongside 3–7 day practical staff training so any operator delivers consistent taste.',
  },
  {
    q: 'How do you maintain authentic Thati Bellam quality year-round?',
    a: 'All palm jaggery and tea leaves are centrally sourced and batch-tested before dispatch through our Partner Supply Desk, avoiding seasonal sugar adulteration.',
  },
  {
    q: 'Can you evaluate my shop location before I pay rent advance?',
    a: 'Yes! Before you finalize any lease, send shop photos, street landmarks, or pin location on WhatsApp (+91 94915 54114) and our team helps audit visibility and footfall viability.',
  },
  {
    q: 'Can I taste the tea and inspect materials before committing?',
    a: 'Absolutely. You can either visit our Hyderabad Flagship Tasting Lounge in person or order our ₹999 Founder Tasting & Sample Kit directly via WhatsApp.',
  },
]

export default function Franchise() {
  const { whatsappUrl } = useStore()

  return (
    <>
      <PageIntro
        eyebrow="Franchise & Pricing Models"
        title={
          <>
            Built to earn trust from <em>Day One.</em>
          </>
        }
        description="Transparent investment formats, zero chef dependency, centralized pure palm jaggery supply, and end-to-end launch execution in 14–21 days."
        image="https://images.pexels.com/photos/31141291/pexels-photo-31141291/free-photo-of-classic-indian-chai-on-wooden-table.jpeg?auto=compress&cs=tinysrgb&w=1200"
        imageAlt="Classic Indian Thati Bellam chai served warm"
      />

      <section className="section">
        <div className="section-topline">
          <SectionHeading
            eyebrow="Three Turnkey Formats"
            title={
              <>
                Investment packages &amp; <em>complete deliverables.</em>
              </>
            }
            text="Every tier includes Majin Tea branding boards, brewing infrastructure, opening starter stock, and staff training."
          />
          <WhatsAppButton
            variant="leaf"
            message="Hello Majin Tea, please send the detailed cost breakup & ROI sheet for your franchise formats."
          >
            WhatsApp · {DISPLAY_PHONE}
          </WhatsAppButton>
        </div>

        <div className="grid-3" style={{ marginBottom: 60 }}>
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
                    `Hello Majin Tea, please send the full equipment list and agreement brief for "${tier.name}" (${tier.investment}).`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className={`button ${tier.featured ? 'button-cream' : 'button-dark'}`}
                >
                  <MessageCircle size={16} /> Get Full Breakdown
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <RoiCalculator />
      </section>

      {/* Transparent Pre-Investment Diligence Checklist merged from v2 */}
      <section className="section-cream">
        <div className="section">
          <div className="checklist-grid">
            <Reveal>
              <div className="checklist-photo-card">
                <img
                  src="https://assets.mixkit.co/videos/22268/22268-thumb-720-0.jpg"
                  alt="Spiced botanical tea and warm palm jaggery teapot"
                  loading="lazy"
                />
                <span className="checklist-photo-tag">BEFORE YOU INVEST · WRITTEN CLARITY</span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div>
                <SectionHeading
                  eyebrow="Make an informed decision"
                  title={
                    <>
                      Clarity is part of <em>the partnership.</em>
                    </>
                  }
                  text="Before committing to any tea franchise, review every financial and operational detail in writing with our team."
                />
                <ul className="franchise-checklist">
                  {FRANCHISE_DILIGENCE_CHECKLIST.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={18} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="franchise-assurance">
                  <BadgeCheck size={19} />
                  <span>
                    Ask for written terms, sample raw-material pricing, and live tasting confirmation before paying any advance.
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <SectionHeading
          eyebrow="What We Deliver"
          title={
            <>
              21-day launch roadmap &amp; <em>support pillars.</em>
            </>
          }
        />
        <div className="grid-4" style={{ marginTop: 34, marginBottom: 42 }}>
          {LAUNCH_TIMELINE.map((step, i) => (
            <Reveal key={step.day} delay={i * 0.06}>
              <div className="surface-card" style={{ height: '100%' }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--jaggery-deep)', letterSpacing: '0.1em' }}>
                  {step.day}
                </span>
                <h3 style={{ marginTop: 8 }}>{step.title}</h3>
                <p>{step.detail}</p>
              </div>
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
            eyebrow="Founder Questions"
            title={
              <>
                Honest answers before <em>you invest.</em>
              </>
            }
          />
          <div className="grid-2" style={{ marginTop: 32 }}>
            {FRANCHISE_FAQS.map((faq) => (
              <div key={faq.q} className="surface-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                  <HelpCircle size={18} color="#9C5914" />
                  <h3 style={{ margin: 0, fontSize: 20 }}>{faq.q}</h3>
                </div>
                <p>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
