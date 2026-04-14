import { Link } from 'react-router-dom'

function OwlSymbol() {
  return (
    <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', maxWidth: '320px' }}>
      {/* Outer rings */}
      <circle cx="150" cy="150" r="140" stroke="#22D3EE" strokeWidth="0.5" strokeOpacity="0.1" strokeDasharray="4 6" />
      <circle cx="150" cy="150" r="120" stroke="#22D3EE" strokeWidth="0.5" strokeOpacity="0.15" />
      <circle cx="150" cy="150" r="100" stroke="#22D3EE" strokeWidth="0.5" strokeOpacity="0.08" strokeDasharray="2 8" />

      {/* Owl body */}
      <ellipse cx="150" cy="185" rx="55" ry="68" fill="#061843" stroke="#22D3EE" strokeWidth="1.2" />

      {/* Wings */}
      <path d="M95 165 Q60 200 68 248 Q100 215 115 185 Z" fill="#061843" stroke="#22D3EE" strokeWidth="0.8" />
      <path d="M205 165 Q240 200 232 248 Q200 215 185 185 Z" fill="#061843" stroke="#22D3EE" strokeWidth="0.8" />

      {/* Feather lines */}
      <path d="M115 175 Q150 170 185 175" stroke="#22D3EE" strokeWidth="0.5" strokeOpacity="0.3" />
      <path d="M112 193 Q150 188 188 193" stroke="#22D3EE" strokeWidth="0.5" strokeOpacity="0.3" />
      <path d="M114 211 Q150 206 186 211" stroke="#22D3EE" strokeWidth="0.5" strokeOpacity="0.3" />
      <path d="M118 229 Q150 224 182 229" stroke="#22D3EE" strokeWidth="0.5" strokeOpacity="0.3" />

      {/* Head */}
      <ellipse cx="150" cy="125" rx="48" ry="50" fill="#061843" stroke="#22D3EE" strokeWidth="1.2" />

      {/* Ear tufts */}
      <path d="M115 98 L107 72 L125 92 Z" fill="#061843" stroke="#22D3EE" strokeWidth="1" />
      <path d="M185 98 L193 72 L175 92 Z" fill="#061843" stroke="#22D3EE" strokeWidth="1" />

      {/* Facial disc */}
      <ellipse cx="150" cy="130" rx="38" ry="36" fill="none" stroke="#22D3EE" strokeWidth="0.6" strokeOpacity="0.4" />

      {/* Eyes */}
      <circle cx="134" cy="122" r="16" fill="#050D22" stroke="#22D3EE" strokeWidth="1.2" />
      <circle cx="166" cy="122" r="16" fill="#050D22" stroke="#22D3EE" strokeWidth="1.2" />
      <circle cx="134" cy="122" r="11" fill="#08215B" />
      <circle cx="166" cy="122" r="11" fill="#08215B" />
      <circle cx="134" cy="122" r="10" fill="none" stroke="#22D3EE" strokeWidth="1.5" strokeOpacity="0.8" />
      <circle cx="166" cy="122" r="10" fill="none" stroke="#22D3EE" strokeWidth="1.5" strokeOpacity="0.8" />
      <circle cx="134" cy="122" r="5.5" fill="#22D3EE" />
      <circle cx="166" cy="122" r="5.5" fill="#22D3EE" />
      <circle cx="134" cy="122" r="2.5" fill="#050810" />
      <circle cx="166" cy="122" r="2.5" fill="#050810" />
      <circle cx="137" cy="119" r="2" fill="white" fillOpacity="0.9" />
      <circle cx="169" cy="119" r="2" fill="white" fillOpacity="0.9" />

      {/* Beak */}
      <path d="M145 136 L150 144 L155 136 Q150 133 145 136Z" fill="#22D3EE" fillOpacity="0.85" />

      {/* Data points */}
      {[[30,80],[270,80],[20,200],[280,200],[150,20]].map(([x,y],i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="3" fill="#22D3EE" fillOpacity="0.4" />
          <line x1={x} y1={y} x2={150} y2={150} stroke="#22D3EE" strokeWidth="0.4" strokeOpacity="0.15" />
        </g>
      ))}
    </svg>
  )
}

function ValueCard({ icon, title, desc, delay }) {
  return (
    <div className={`fade-up-delay-${delay}`} style={{
      padding: '2rem',
      border: '1px solid rgba(34,211,238,0.12)',
      borderRadius: '16px',
      background: 'rgba(8,33,91,0.15)',
      backdropFilter: 'blur(12px)',
      transition: 'all 0.35s ease',
      cursor: 'default',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.border = '1px solid rgba(34,211,238,0.35)'
      e.currentTarget.style.background = 'rgba(8,33,91,0.3)'
      e.currentTarget.style.transform = 'translateY(-6px)'
      e.currentTarget.style.boxShadow = '0 20px 50px rgba(0,0,0,0.3)'
    }}
    onMouseLeave={e => {
      e.currentTarget.style.border = '1px solid rgba(34,211,238,0.12)'
      e.currentTarget.style.background = 'rgba(8,33,91,0.15)'
      e.currentTarget.style.transform = 'translateY(0)'
      e.currentTarget.style.boxShadow = 'none'
    }}>
      <div style={{
        width: '48px', height: '48px', borderRadius: '12px',
        background: 'rgba(34,211,238,0.1)',
        border: '1px solid rgba(34,211,238,0.2)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '1.4rem', marginBottom: '1.2rem',
      }}>{icon}</div>
      <h4 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.6rem', color: '#F8FAFF' }}>{title}</h4>
      <p style={{ fontSize: '0.9rem', color: 'rgba(248,250,255,0.55)', lineHeight: 1.7 }}>{desc}</p>
    </div>
  )
}

export default function About() {
  return (
    <main style={{ minHeight: '100vh', paddingTop: '72px' }}>
      {/* Hero */}
      <section style={{
        padding: '6rem 5vw 4rem',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: 0, right: 0,
          width: '50%', height: '100%',
          background: 'radial-gradient(ellipse at top right, rgba(8,33,91,0.4) 0%, transparent 65%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(34,211,238,0.3), transparent)',
        }} />

        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <p className="fade-up-delay-1" style={{
            fontSize: '0.75rem', letterSpacing: '0.15em', color: '#22D3EE',
            textTransform: 'uppercase', marginBottom: '1rem',
          }}>About Adnexa</p>
          <h1 className="fade-up-delay-2" style={{
            fontFamily: 'Syne', fontWeight: 800,
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            lineHeight: 1.08, marginBottom: '2rem',
            maxWidth: '700px',
          }}>
            The Agency That Sees What Others <span style={{ color: '#22D3EE' }}>Miss</span>
          </h1>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '5rem',
            alignItems: 'center',
          }} className="about-grid">
            <div>
              <p className="fade-up-delay-3" style={{
                fontSize: '1.05rem', color: 'rgba(248,250,255,0.65)',
                lineHeight: 1.8, marginBottom: '1.5rem',
              }}>
                ADNEXA was founded on a singular belief: that great marketing is not about shouting louder — it's about seeing clearer. Like the owl that sees through darkness with precision and calm, we bring strategic intelligence to every campaign we run.
              </p>
              <p className="fade-up-delay-4" style={{
                fontSize: '1.05rem', color: 'rgba(248,250,255,0.65)',
                lineHeight: 1.8, marginBottom: '2rem',
              }}>
                Our name comes from the Latin root meaning "connected" or "appendage" — a nod to how we become an integral extension of your brand, not just a vendor. We don't do cookie-cutter. We do custom, data-led, and impact-driven.
              </p>
              <Link to="/contact">
                <button className="fade-up-delay-5" style={{
                  background: 'transparent',
                  border: '1.5px solid #22D3EE',
                  color: '#22D3EE',
                  padding: '12px 28px',
                  borderRadius: '8px',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  letterSpacing: '0.05em',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#22D3EE'; e.currentTarget.style.color = '#050810' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#22D3EE' }}>
                  Work With Us →
                </button>
              </Link>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', animation: 'float 7s ease-in-out infinite' }}>
              <OwlSymbol />
            </div>
          </div>
        </div>
      </section>

      {/* Owl Symbolism */}
      <section style={{
        padding: '5rem 5vw',
        background: 'rgba(8,33,91,0.12)',
        borderTop: '1px solid rgba(34,211,238,0.06)',
        borderBottom: '1px solid rgba(34,211,238,0.06)',
      }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <p style={{ fontSize: '0.75rem', letterSpacing: '0.15em', color: '#22D3EE', textTransform: 'uppercase', marginBottom: '0.8rem' }}>The Owl Ethos</p>
            <h2 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
              Why the Owl?
            </h2>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.5rem',
          }}>
            <ValueCard delay={1} icon="🦉" title="Wisdom" desc="The owl has symbolized wisdom for millennia. We bring deep expertise across every marketing discipline, backed by data and experience." />
            <ValueCard delay={2} icon="🎯" title="Strategy" desc="Owls don't hunt randomly — they study, wait, and strike with precision. Our campaigns are built on careful analysis, not guesswork." />
            <ValueCard delay={3} icon="👁" title="Vision" desc="360° sight. Owls see what others can't. We spot market opportunities, audience gaps, and competitive angles your competitors overlook." />
            <ValueCard delay={4} icon="🌙" title="Clarity in the Dark" desc="In uncertain markets, ADNEXA illuminates the path forward with performance analytics and transparent reporting." />
          </div>
        </div>
      </section>

      {/* Team values */}
      <section style={{ padding: '6rem 5vw' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', marginBottom: '1rem' }}>
              Built on <span style={{ color: '#22D3EE' }}>Principles</span>
            </h2>
            <p style={{ color: 'rgba(248,250,255,0.5)', maxWidth: '480px', margin: '0 auto' }}>
              Our culture isn't just talk — it's in every deliverable we ship.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1px',
            border: '1px solid rgba(34,211,238,0.1)',
            borderRadius: '16px',
            overflow: 'hidden',
          }} className="principles-grid">
            {[
              { num: '01', title: 'Data First', desc: 'Every decision is backed by numbers, not opinions.' },
              { num: '02', title: 'Full Transparency', desc: 'You see everything we see — no black boxes.' },
              { num: '03', title: 'Obsessive Detail', desc: 'We sweat the small stuff so results are large.' },
              { num: '04', title: 'Radical Ownership', desc: 'Your goals are our goals. Period.' },
              { num: '05', title: 'Creative Courage', desc: 'We push boundaries because safe rarely scales.' },
              { num: '06', title: 'Long Game', desc: 'We build brands that compound over time.' },
            ].map(({ num, title, desc }, i) => (
              <div key={i} style={{
                padding: '2.5rem',
                background: 'rgba(8,33,91,0.1)',
                borderRight: (i + 1) % 3 !== 0 ? '1px solid rgba(34,211,238,0.08)' : 'none',
                borderBottom: i < 3 ? '1px solid rgba(34,211,238,0.08)' : 'none',
                transition: 'background 0.3s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(8,33,91,0.3)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(8,33,91,0.1)'}>
                <div style={{ fontFamily: 'Syne', fontSize: '0.7rem', color: '#22D3EE', letterSpacing: '0.1em', marginBottom: '0.8rem' }}>{num}</div>
                <h4 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1rem', marginBottom: '0.5rem' }}>{title}</h4>
                <p style={{ fontSize: '0.85rem', color: 'rgba(248,250,255,0.5)', lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
          .principles-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) {
          .principles-grid > div { border-right: none !important; }
        }
      `}</style>
    </main>
  )
}