import { Award, MessageCircle, ShieldCheck, Users } from 'lucide-react'
import { PageIntro, Reveal, SectionHeading } from '../components/UI'
import { MEMBER_SERVICES, PARTNER_TRUST_QUOTES, TEAM_MEMBERS } from '../data'
import { useStore } from '../store'

export default function MembersAndAbout() {
  const { whatsappUrl } = useStore()

  return (
    <>
      <PageIntro
        eyebrow="Members, Leadership & Partner Desk"
        title={
          <>
            A dedicated team behind <em>every cup &amp; partner.</em>
          </>
        }
        description="Meet the specialists guiding outlet selection, pure palm jaggery sourcing, fabrication, and ongoing member support."
        image="https://images.pexels.com/photos/11833310/pexels-photo-11833310.jpeg?auto=compress&cs=tinysrgb&w=1400"
        imageAlt="Warm creamy spiced chai with cinnamon stick in clean artisan stoneware cup"
      />

      <section className="section">
        <SectionHeading
          eyebrow="Franchise Leadership"
          title={
            <>
              Direct human accountability, <em>never automated runarounds.</em>
            </>
          }
          text="Speak directly with the people overseeing location evaluation, jaggery quality, signage setup, and barista training."
        />

        <div className="grid-4" style={{ marginTop: 32 }}>
          {TEAM_MEMBERS.map((member, i) => (
            <Reveal key={member.name} delay={i * 0.06}>
              <div className="member-card" style={{ height: '100%' }}>
                <div className="member-avatar">{member.initials}</div>
                <div>
                  <h3 style={{ fontFamily: 'var(--serif)', fontSize: 22, margin: 0, color: 'var(--roast)' }}>
                    {member.name}
                  </h3>
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--jaggery-deep)' }}>{member.role}</span>
                </div>
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--muted)', flex: 1 }}>{member.bio}</p>
                <a
                  href={whatsappUrl(member.waPrompt)}
                  target="_blank"
                  rel="noreferrer"
                  className="mini-wa-btn"
                  style={{ alignSelf: 'flex-start', marginTop: 6 }}
                >
                  <MessageCircle size={14} /> WhatsApp Desk
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-cream">
        <div className="section">
          <SectionHeading
            eyebrow="Active Partner Support"
            title={
              <>
                Member Services Desk — <em>built for smooth daily operations.</em>
              </>
            }
            text="Existing franchise partners and newly signed founders use these one-tap WhatsApp desks for restocks, staff training, and technical support."
          />

          <div className="grid-2" style={{ marginTop: 32, marginBottom: 42 }}>
            {MEMBER_SERVICES.map((svc, i) => (
              <Reveal key={svc.title} delay={i * 0.06}>
                <div className="surface-card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <div className="icon-badge">
                    {i % 2 === 0 ? <Users size={20} /> : <ShieldCheck size={20} />}
                  </div>
                  <h3>{svc.title}</h3>
                  <p style={{ flex: 1, marginBottom: 16 }}>{svc.desc}</p>
                  <a
                    href={whatsappUrl(svc.message)}
                    target="_blank"
                    rel="noreferrer"
                    className="button button-dark"
                    style={{ alignSelf: 'flex-start' }}
                  >
                    <MessageCircle size={16} /> {svc.action}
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
                  padding: 30,
                  border: '1px solid rgba(227,168,75,0.35)',
                }}
              >
                <Award size={20} color="#E3A84B" style={{ marginBottom: 10 }} />
                <p style={{ fontFamily: 'var(--serif)', fontSize: 20, lineHeight: 1.5, margin: '0 0 14px' }}>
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
    </>
  )
}
