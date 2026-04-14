import { Link } from 'react-router-dom'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={{
      background: '#050810',
      borderTop: '1px solid rgba(34,211,238,0.08)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Top gradient line */}
      <div style={{
        position: 'absolute', top: 0, left: '10%', right: '10%', height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(34,211,238,0.4), transparent)',
      }} />

      {/* Background subtlety */}
      <div style={{
        position: 'absolute', bottom: 0, left: '50%',
        transform: 'translateX(-50%)',
        width: '600px', height: '300px',
        background: 'radial-gradient(ellipse at bottom, rgba(8,33,91,0.25) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Main footer content */}
      <div style={{ padding: '5rem 5vw 3rem', position: 'relative', zIndex: 1 }}>
        <div style={{
          maxWidth: '1200px', margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1.5fr',
          gap: '3rem',
        }} className="footer-grid">

          {/* Brand */}
          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.2rem' }}>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="15" stroke="#22D3EE" strokeWidth="1.5" />
                <ellipse cx="16" cy="20" rx="7" ry="5" fill="#08215B" stroke="#22D3EE" strokeWidth="1" />
                <circle cx="13" cy="14" r="3.5" fill="#08215B" stroke="#22D3EE" strokeWidth="1" />
                <circle cx="19" cy="14" r="3.5" fill="#08215B" stroke="#22D3EE" strokeWidth="1" />
                <circle cx="13" cy="14" r="1.8" fill="#22D3EE" />
                <circle cx="19" cy="14" r="1.8" fill="#22D3EE" />
                <circle cx="13.7" cy="13.3" r="0.6" fill="white" />
                <circle cx="19.7" cy="13.3" r="0.6" fill="white" />
                <path d="M14.5 17.5 Q16 18.5 17.5 17.5" stroke="#22D3EE" strokeWidth="0.8" strokeLinecap="round" fill="none" />
                <path d="M10 11 L8 8 M22 11 L24 8" stroke="#22D3EE" strokeWidth="1" strokeLinecap="round" />
              </svg>
              <span style={{
                fontFamily: 'Syne, sans-serif',
                fontWeight: 800, fontSize: '1.3rem', letterSpacing: '0.08em',
                background: 'linear-gradient(90deg, #F8FAFF 0%, #22D3EE 100%)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>ADNEXA</span>
            </Link>
            <p style={{
              fontSize: '0.88rem', color: 'rgba(248,250,255,0.45)',
              lineHeight: 1.75, maxWidth: '300px', marginBottom: '1.8rem',
            }}>
              The digital marketing agency that sees further. We combine strategic wisdom with performance data to build brands that scale.
            </p>

            {/* Social icons */}
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {[
                { label: 'X', path: 'M4 4 L16 16 M16 4 L4 16' },
                { label: 'Li', path: 'M3 8 L3 17 M3 5 A1 1 0 1 1 3.01 5 M7 8 L7 17 M7 11 C7 9 9 8 11 9 L11 17' },
                { label: 'Ig', path: 'M5 5 L15 5 L15 15 L5 15 Z M10 10 A2 2 0 1 1 10.01 10 M13.5 6.5 A0.5 0.5 0 1 1 13.51 6.5' },
              ].map(({ label }) => (
                <a
                  key={label}
                  href="#"
                  style={{
                    width: '36px', height: '36px', borderRadius: '8px',
                    border: '1px solid rgba(34,211,238,0.15)',
                    background: 'rgba(8,33,91,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.7rem', fontFamily: 'Syne', fontWeight: 700,
                    color: 'rgba(248,250,255,0.5)',
                    transition: 'all 0.25s ease',
                    letterSpacing: '0',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'rgba(34,211,238,0.4)'
                    e.currentTarget.style.color = '#22D3EE'
                    e.currentTarget.style.background = 'rgba(34,211,238,0.08)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'rgba(34,211,238,0.15)'
                    e.currentTarget.style.color = 'rgba(248,250,255,0.5)'
                    e.currentTarget.style.background = 'rgba(8,33,91,0.2)'
                  }}
                >{label}</a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h5 style={{
              fontFamily: 'Syne', fontWeight: 700, fontSize: '0.8rem',
              letterSpacing: '0.12em', textTransform: 'uppercase',
              color: 'rgba(248,250,255,0.35)', marginBottom: '1.3rem',
            }}>Navigation</h5>
            {[
              { to: '/', label: 'Home' },
              { to: '/about', label: 'About' },
              { to: '/services', label: 'Services' },
              { to: '/contact', label: 'Contact' },
            ].map(({ to, label }) => (
              <Link key={to} to={to} style={{
                display: 'block', marginBottom: '0.7rem',
                fontSize: '0.88rem', color: 'rgba(248,250,255,0.5)',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.color = '#22D3EE'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(248,250,255,0.5)'}>
                {label}
              </Link>
            ))}
          </div>

          {/* Services */}
          <div>
            <h5 style={{
              fontFamily: 'Syne', fontWeight: 700, fontSize: '0.8rem',
              letterSpacing: '0.12em', textTransform: 'uppercase',
              color: 'rgba(248,250,255,0.35)', marginBottom: '1.3rem',
            }}>Services</h5>
            {[
              'Performance Marketing',
              'SEO & Growth',
              'Brand Identity',
              'Social Media',
              'Email Automation',
              'Analytics',
            ].map(s => (
              <Link key={s} to="/services" style={{
                display: 'block', marginBottom: '0.7rem',
                fontSize: '0.85rem', color: 'rgba(248,250,255,0.45)',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.color = '#22D3EE'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(248,250,255,0.45)'}>
                {s}
              </Link>
            ))}
          </div>

          {/* Newsletter */}
          <div>
            <h5 style={{
              fontFamily: 'Syne', fontWeight: 700, fontSize: '0.8rem',
              letterSpacing: '0.12em', textTransform: 'uppercase',
              color: 'rgba(248,250,255,0.35)', marginBottom: '1.3rem',
            }}>Stay Sharp</h5>
            <p style={{ fontSize: '0.85rem', color: 'rgba(248,250,255,0.45)', lineHeight: 1.65, marginBottom: '1.2rem' }}>
              Marketing intelligence, strategy breakdowns, and brand insights — straight to your inbox.
            </p>
            <div style={{ display: 'flex', gap: '8px', flexDirection: 'column' }}>
              <input
                type="email"
                placeholder="your@email.com"
                style={{
                  background: 'rgba(8,33,91,0.2)',
                  border: '1px solid rgba(34,211,238,0.15)',
                  borderRadius: '8px',
                  padding: '11px 14px',
                  color: '#F8FAFF',
                  fontSize: '0.85rem',
                  outline: 'none',
                  width: '100%',
                  transition: 'border-color 0.25s ease',
                }}
                onFocus={e => e.target.style.borderColor = 'rgba(34,211,238,0.4)'}
                onBlur={e => e.target.style.borderColor = 'rgba(34,211,238,0.15)'}
              />
              <button style={{
                background: 'linear-gradient(135deg, #22D3EE, #0EA5C9)',
                color: '#050810',
                border: 'none',
                padding: '11px',
                borderRadius: '8px',
                fontWeight: 700,
                fontSize: '0.82rem',
                letterSpacing: '0.05em',
                transition: 'all 0.25s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.9'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
                Subscribe →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        borderTop: '1px solid rgba(34,211,238,0.06)',
        padding: '1.5rem 5vw',
        position: 'relative', zIndex: 1,
      }}>
        <div style={{
          maxWidth: '1200px', margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
        }}>
          <p style={{ fontSize: '0.78rem', color: 'rgba(248,250,255,0.25)' }}>
            © {year} ADNEXA Digital Agency. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(item => (
              <a key={item} href="#" style={{
                fontSize: '0.75rem', color: 'rgba(248,250,255,0.25)',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.color = 'rgba(34,211,238,0.7)'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(248,250,255,0.25)'}>
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 560px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  )
}