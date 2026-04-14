import { Link } from 'react-router-dom'

const services = [
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="28" height="28">
        <circle cx="20" cy="20" r="18" stroke="#22D3EE" strokeWidth="1.5" strokeOpacity="0.4" />
        <path d="M10 28 L16 20 L21 24 L28 14 L34 18" stroke="#22D3EE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="16" cy="20" r="2" fill="#22D3EE" />
        <circle cx="21" cy="24" r="2" fill="#22D3EE" />
        <circle cx="28" cy="14" r="2" fill="#22D3EE" />
      </svg>
    ),
    title: 'Performance Marketing',
    tag: 'PAID MEDIA',
    desc: 'Laser-focused paid campaigns across Google, Meta, LinkedIn, and beyond. We engineer funnels that convert intent into revenue, not just clicks.',
    metrics: ['4.9× average ROAS', 'Cross-platform attribution', 'Real-time optimization'],
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="28" height="28">
        <circle cx="20" cy="20" r="18" stroke="#22D3EE" strokeWidth="1.5" strokeOpacity="0.4" />
        <circle cx="20" cy="15" r="4" stroke="#22D3EE" strokeWidth="1.5" />
        <path d="M12 30 C12 24 28 24 28 30" stroke="#22D3EE" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M28 12 L32 8 M32 12 L28 8" stroke="#22D3EE" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="30" cy="10" r="5" stroke="#22D3EE" strokeWidth="1" strokeOpacity="0.4" />
      </svg>
    ),
    title: 'SEO & Organic Growth',
    tag: 'SEARCH',
    desc: 'Long-term visibility built on technical excellence, content strategy, and authority signals. We make Google work for you around the clock.',
    metrics: ['Technical SEO audits', 'Content gap analysis', 'Link authority building'],
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="28" height="28">
        <circle cx="20" cy="20" r="18" stroke="#22D3EE" strokeWidth="1.5" strokeOpacity="0.4" />
        <rect x="10" y="13" width="20" height="14" rx="2" stroke="#22D3EE" strokeWidth="1.5" />
        <path d="M10 18 L30 18" stroke="#22D3EE" strokeWidth="1" strokeOpacity="0.5" />
        <circle cx="14" cy="15.5" r="1" fill="#22D3EE" />
        <circle cx="17" cy="15.5" r="1" fill="#22D3EE" />
        <path d="M14 22 L20 22 M14 25 L18 25" stroke="#22D3EE" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    title: 'Brand Identity & Design',
    tag: 'BRANDING',
    desc: 'From logo marks to full brand systems — we craft identities that carry premium weight, inspire trust, and stay memorable in crowded markets.',
    metrics: ['Visual identity systems', 'Brand guidelines', 'UI/UX design'],
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="28" height="28">
        <circle cx="20" cy="20" r="18" stroke="#22D3EE" strokeWidth="1.5" strokeOpacity="0.4" />
        <path d="M14 20 C14 16 26 16 26 20 C26 24 14 24 14 20Z" stroke="#22D3EE" strokeWidth="1.5" fill="none" />
        <circle cx="20" cy="20" r="3" fill="#22D3EE" fillOpacity="0.3" stroke="#22D3EE" strokeWidth="1" />
        <line x1="10" y1="20" x2="14" y2="20" stroke="#22D3EE" strokeWidth="1.5" />
        <line x1="26" y1="20" x2="30" y2="20" stroke="#22D3EE" strokeWidth="1.5" />
      </svg>
    ),
    title: 'Social Media Intelligence',
    tag: 'SOCIAL',
    desc: 'Audience-first social strategies that build communities, drive engagement, and turn followers into loyal advocates and customers.',
    metrics: ['Organic + paid strategy', 'Content calendars', 'Influencer coordination'],
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="28" height="28">
        <circle cx="20" cy="20" r="18" stroke="#22D3EE" strokeWidth="1.5" strokeOpacity="0.4" />
        <path d="M10 14 L20 10 L30 14 L30 22 C30 27 20 31 20 31 C20 31 10 27 10 22 Z" stroke="#22D3EE" strokeWidth="1.5" fill="none" />
        <path d="M15 21 L18 24 L25 17" stroke="#22D3EE" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'Email & CRM Automation',
    tag: 'RETENTION',
    desc: 'Lifecycle marketing that keeps customers engaged long after the first sale. Flows, sequences, and segmentation that run on autopilot.',
    metrics: ['Automated flows', 'A/B testing', 'Retention analytics'],
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="28" height="28">
        <circle cx="20" cy="20" r="18" stroke="#22D3EE" strokeWidth="1.5" strokeOpacity="0.4" />
        <rect x="9" y="24" width="5" height="8" rx="1" fill="#22D3EE" fillOpacity="0.3" stroke="#22D3EE" strokeWidth="1" />
        <rect x="17" y="18" width="5" height="14" rx="1" fill="#22D3EE" fillOpacity="0.3" stroke="#22D3EE" strokeWidth="1" />
        <rect x="25" y="12" width="5" height="20" rx="1" fill="#22D3EE" fillOpacity="0.3" stroke="#22D3EE" strokeWidth="1" />
        <circle cx="32" cy="10" r="3" fill="#22D3EE" fillOpacity="0.6" stroke="#22D3EE" strokeWidth="1" />
      </svg>
    ),
    title: 'Analytics & Reporting',
    tag: 'DATA',
    desc: 'Custom dashboards and deep-dive reports that tell the story behind your numbers. We turn data into decisions, not spreadsheets.',
    metrics: ['Unified dashboards', 'Attribution modeling', 'Monthly strategy reviews'],
  },
]

function ServiceCard({ service, index }) {
  return (
    <div style={{
      padding: '2rem',
      border: '1px solid rgba(34,211,238,0.1)',
      borderRadius: '16px',
      background: 'rgba(8,33,91,0.12)',
      backdropFilter: 'blur(10px)',
      transition: 'all 0.35s ease',
      position: 'relative',
      overflow: 'hidden',
      cursor: 'default',
      animation: `fadeUp 0.6s ease ${index * 0.08}s both`,
    }}
    onMouseEnter={e => {
      e.currentTarget.style.border = '1px solid rgba(34,211,238,0.3)'
      e.currentTarget.style.background = 'rgba(8,33,91,0.28)'
      e.currentTarget.style.transform = 'translateY(-8px)'
      e.currentTarget.style.boxShadow = '0 24px 60px rgba(0,0,0,0.35), 0 0 0 1px rgba(34,211,238,0.1)'
      e.currentTarget.querySelector('.service-tag').style.background = 'rgba(34,211,238,0.2)'
    }}
    onMouseLeave={e => {
      e.currentTarget.style.border = '1px solid rgba(34,211,238,0.1)'
      e.currentTarget.style.background = 'rgba(8,33,91,0.12)'
      e.currentTarget.style.transform = 'translateY(0)'
      e.currentTarget.style.boxShadow = 'none'
      e.currentTarget.querySelector('.service-tag').style.background = 'rgba(34,211,238,0.08)'
    }}>
      {/* Top accent */}
      <div style={{
        position: 'absolute', top: 0, left: '20%', right: '20%', height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(34,211,238,0.4), transparent)',
      }} />

      {/* Icon + Tag row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.4rem' }}>
        <div style={{
          width: '52px', height: '52px', borderRadius: '12px',
          background: 'rgba(34,211,238,0.06)',
          border: '1px solid rgba(34,211,238,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {service.icon}
        </div>
        <span className="service-tag" style={{
          fontSize: '0.65rem', letterSpacing: '0.1em',
          color: '#22D3EE', textTransform: 'uppercase',
          background: 'rgba(34,211,238,0.08)',
          border: '1px solid rgba(34,211,238,0.15)',
          padding: '4px 10px', borderRadius: '100px',
          transition: 'background 0.3s ease',
        }}>{service.tag}</span>
      </div>

      <h3 style={{
        fontFamily: 'Syne', fontWeight: 700, fontSize: '1.15rem',
        marginBottom: '0.8rem', color: '#F8FAFF',
      }}>{service.title}</h3>

      <p style={{
        fontSize: '0.88rem', color: 'rgba(248,250,255,0.55)',
        lineHeight: 1.75, marginBottom: '1.5rem',
      }}>{service.desc}</p>

      {/* Metrics */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
        {service.metrics.map((m, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            fontSize: '0.8rem', color: 'rgba(248,250,255,0.45)',
          }}>
            <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#22D3EE', flexShrink: 0 }} />
            {m}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Services() {
  return (
    <main style={{ minHeight: '100vh', paddingTop: '72px' }}>
      {/* Header */}
      <section style={{ padding: '5rem 5vw 3rem', position: 'relative' }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(34,211,238,0.3), transparent)',
        }} />
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: `
            linear-gradient(rgba(34,211,238,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34,211,238,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }} />
        <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <p className="fade-up-delay-1" style={{
            fontSize: '0.75rem', letterSpacing: '0.15em', color: '#22D3EE',
            textTransform: 'uppercase', marginBottom: '1rem',
          }}>What We Do</p>
          <h1 className="fade-up-delay-2" style={{
            fontFamily: 'Syne', fontWeight: 800,
            fontSize: 'clamp(2.5rem, 5vw, 3.8rem)',
            lineHeight: 1.08, marginBottom: '1.5rem',
          }}>
            Full-Spectrum <span style={{ color: '#22D3EE' }}>Digital Growth</span>
          </h1>
          <p className="fade-up-delay-3" style={{
            fontSize: '1rem', color: 'rgba(248,250,255,0.55)', lineHeight: 1.8,
          }}>
            We cover every stage of your growth journey — from discovery to conversion to retention. One agency. Total expertise.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section style={{ padding: '2rem 5vw 6rem' }}>
        <div style={{
          maxWidth: '1200px', margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.5rem',
        }}>
          {services.map((service, i) => (
            <ServiceCard key={i} service={service} index={i} />
          ))}
        </div>
      </section>

      {/* Process */}
      <section style={{
        padding: '5rem 5vw',
        background: 'rgba(8,33,91,0.1)',
        borderTop: '1px solid rgba(34,211,238,0.06)',
        borderBottom: '1px solid rgba(34,211,238,0.06)',
      }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <p style={{ fontSize: '0.75rem', letterSpacing: '0.15em', color: '#22D3EE', textTransform: 'uppercase', marginBottom: '0.8rem' }}>Our Process</p>
            <h2 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.6rem)' }}>How We Work</h2>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '0',
            position: 'relative',
          }}>
            {[
              { step: '01', label: 'Discovery', desc: 'Deep dive into your brand, market, and goals.' },
              { step: '02', label: 'Strategy', desc: 'Custom roadmap built around your KPIs.' },
              { step: '03', label: 'Execution', desc: 'Precision campaigns launched with full tracking.' },
              { step: '04', label: 'Optimize', desc: 'Continuous iteration based on live data.' },
              { step: '05', label: 'Scale', desc: 'Amplify what works. Compound your results.' },
            ].map(({ step, label, desc }, i) => (
              <div key={i} style={{
                padding: '2rem 1.5rem',
                position: 'relative',
                textAlign: 'center',
              }}>
                {i < 4 && (
                  <div style={{
                    position: 'absolute', top: '2.5rem', right: '-10px',
                    color: 'rgba(34,211,238,0.3)', fontSize: '1.2rem', zIndex: 2,
                  }}>→</div>
                )}
                <div style={{
                  width: '48px', height: '48px', borderRadius: '50%',
                  border: '1.5px solid rgba(34,211,238,0.3)',
                  background: 'rgba(34,211,238,0.06)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 1rem',
                  fontFamily: 'Syne', fontWeight: 700, fontSize: '0.8rem',
                  color: '#22D3EE',
                }}>{step}</div>
                <h4 style={{ fontFamily: 'Syne', fontWeight: 700, marginBottom: '0.5rem' }}>{label}</h4>
                <p style={{ fontSize: '0.82rem', color: 'rgba(248,250,255,0.45)', lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '7rem 5vw', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 'clamp(1.8rem, 3.5vw, 3rem)', marginBottom: '1rem' }}>
          Ready to <span style={{ color: '#22D3EE' }}>Launch?</span>
        </h2>
        <p style={{ color: 'rgba(248,250,255,0.5)', marginBottom: '2.5rem' }}>Let's map out your growth strategy in a free discovery call.</p>
        <Link to="/contact">
          <button style={{
            background: 'linear-gradient(135deg, #22D3EE, #0EA5C9)',
            color: '#050810',
            border: 'none',
            padding: '14px 40px',
            borderRadius: '8px',
            fontWeight: 700,
            fontSize: '0.95rem',
            letterSpacing: '0.04em',
            transition: 'all 0.3s ease',
            boxShadow: '0 0 30px rgba(34,211,238,0.25)',
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(34,211,238,0.4)' }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 0 30px rgba(34,211,238,0.25)' }}>
            Book a Free Discovery Call
          </button>
        </Link>
      </section>
    </main>
  )
}