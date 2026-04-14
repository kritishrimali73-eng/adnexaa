import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '', email: '', company: '', service: '', message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [focused, setFocused] = useState(null)

  const handleChange = e => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    setSubmitted(true)
  }

  const inputStyle = (name) => ({
    width: '100%',
    background: 'rgba(8,33,91,0.2)',
    border: `1px solid ${focused === name ? 'rgba(34,211,238,0.5)' : 'rgba(34,211,238,0.12)'}`,
    borderRadius: '10px',
    padding: '14px 18px',
    color: '#F8FAFF',
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'all 0.25s ease',
    boxShadow: focused === name ? '0 0 20px rgba(34,211,238,0.08)' : 'none',
  })

  const labelStyle = {
    display: 'block',
    fontSize: '0.78rem',
    letterSpacing: '0.08em',
    color: 'rgba(248,250,255,0.5)',
    textTransform: 'uppercase',
    marginBottom: '8px',
    fontFamily: 'Syne, sans-serif',
  }

  return (
    <main style={{ minHeight: '100vh', paddingTop: '72px' }}>
      {/* Header */}
      <section style={{ padding: '5rem 5vw 3rem', position: 'relative' }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(34,211,238,0.3), transparent)',
        }} />
        <div style={{
          position: 'absolute', top: 0, right: 0, width: '40%', height: '400px',
          background: 'radial-gradient(ellipse at top right, rgba(8,33,91,0.4) 0%, transparent 65%)',
          pointerEvents: 'none',
        }} />
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <p className="fade-up-delay-1" style={{
            fontSize: '0.75rem', letterSpacing: '0.15em', color: '#22D3EE',
            textTransform: 'uppercase', marginBottom: '1rem',
          }}>Get in Touch</p>
          <h1 className="fade-up-delay-2" style={{
            fontFamily: 'Syne', fontWeight: 800,
            fontSize: 'clamp(2.2rem, 4.5vw, 3.5rem)',
            lineHeight: 1.08, marginBottom: '1.2rem',
          }}>
            Let's Build Your <span style={{ color: '#22D3EE' }}>Next Campaign</span>
          </h1>
          <p className="fade-up-delay-3" style={{
            fontSize: '1rem', color: 'rgba(248,250,255,0.55)', lineHeight: 1.75,
          }}>
            Tell us about your brand and goals. We'll get back to you within 24 hours with a tailored proposal.
          </p>
        </div>
      </section>

      {/* Content */}
      <section style={{ padding: '1rem 5vw 7rem' }}>
        <div style={{
          maxWidth: '1100px', margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 1.6fr',
          gap: '4rem',
          alignItems: 'start',
        }} className="contact-grid">

          {/* Left info */}
          <div>
            <div style={{
              padding: '2rem',
              border: '1px solid rgba(34,211,238,0.12)',
              borderRadius: '16px',
              background: 'rgba(8,33,91,0.15)',
              backdropFilter: 'blur(12px)',
              marginBottom: '1.5rem',
            }}>
              <h3 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1rem', marginBottom: '1.5rem', color: '#22D3EE' }}>
                Why Choose ADNEXA?
              </h3>
              {[
                { icon: '🦉', text: 'Wisdom-led strategy, not guesswork' },
                { icon: '⚡', text: '72-hour onboarding turnaround' },
                { icon: '📊', text: 'Weekly performance reporting' },
                { icon: '🔒', text: 'No lock-in contracts' },
                { icon: '🎯', text: 'Dedicated account strategist' },
              ].map(({ icon, text }, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: '12px',
                  padding: '10px 0',
                  borderBottom: i < 4 ? '1px solid rgba(34,211,238,0.06)' : 'none',
                }}>
                  <span style={{ fontSize: '1.1rem' }}>{icon}</span>
                  <span style={{ fontSize: '0.88rem', color: 'rgba(248,250,255,0.6)' }}>{text}</span>
                </div>
              ))}
            </div>

            {/* Contact details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { label: 'Email', value: 'hello@adnexa.com' },
                { label: 'Response Time', value: 'Within 24 hours' },
                { label: 'Discovery Calls', value: 'Mon–Fri, 9AM–6PM IST' },
              ].map(({ label, value }) => (
                <div key={label} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '12px 16px',
                  border: '1px solid rgba(34,211,238,0.08)',
                  borderRadius: '10px',
                  background: 'rgba(8,33,91,0.1)',
                }}>
                  <span style={{ fontSize: '0.75rem', letterSpacing: '0.08em', color: 'rgba(248,250,255,0.4)', textTransform: 'uppercase' }}>{label}</span>
                  <span style={{ fontSize: '0.85rem', color: '#22D3EE', fontWeight: 500 }}>{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <div>
            {submitted ? (
              <div style={{
                padding: '4rem 2rem',
                border: '1px solid rgba(34,211,238,0.25)',
                borderRadius: '20px',
                background: 'rgba(8,33,91,0.2)',
                backdropFilter: 'blur(20px)',
                textAlign: 'center',
                animation: 'fadeUp 0.6s ease both',
              }}>
                <div style={{
                  width: '80px', height: '80px', borderRadius: '50%',
                  background: 'rgba(34,211,238,0.1)',
                  border: '2px solid rgba(34,211,238,0.4)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '2rem', margin: '0 auto 1.5rem',
                }}>🦉</div>
                <h3 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '1.6rem', marginBottom: '0.8rem', color: '#22D3EE' }}>
                  Message Received!
                </h3>
                <p style={{ color: 'rgba(248,250,255,0.6)', lineHeight: 1.7, maxWidth: '380px', margin: '0 auto 2rem' }}>
                  Our strategists are already on it. Expect a personalized response within 24 hours.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', company: '', service: '', message: '' }) }}
                  style={{
                    background: 'transparent',
                    border: '1px solid rgba(34,211,238,0.3)',
                    color: '#22D3EE',
                    padding: '10px 24px',
                    borderRadius: '8px',
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(34,211,238,0.1)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{
                  padding: '2.5rem',
                  border: '1px solid rgba(34,211,238,0.12)',
                  borderRadius: '20px',
                  background: 'rgba(8,33,91,0.12)',
                  backdropFilter: 'blur(16px)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.4rem',
                  animation: 'fadeUp 0.6s ease both',
                }}
              >
                {/* Top accent */}
                <div style={{
                  position: 'relative',
                  height: '3px',
                  background: 'linear-gradient(90deg, #22D3EE, #08215B)',
                  borderRadius: '2px',
                  marginBottom: '0.5rem',
                }} />

                {/* Row 1 */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }} className="form-row">
                  <div>
                    <label style={labelStyle}>Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Alex Johnson"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => setFocused('name')}
                      onBlur={() => setFocused(null)}
                      required
                      style={inputStyle('name')}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="alex@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocused('email')}
                      onBlur={() => setFocused(null)}
                      required
                      style={inputStyle('email')}
                    />
                  </div>
                </div>

                {/* Row 2 */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }} className="form-row">
                  <div>
                    <label style={labelStyle}>Company</label>
                    <input
                      type="text"
                      name="company"
                      placeholder="Your Company"
                      value={formData.company}
                      onChange={handleChange}
                      onFocus={() => setFocused('company')}
                      onBlur={() => setFocused(null)}
                      style={inputStyle('company')}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Service Interested In</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      onFocus={() => setFocused('service')}
                      onBlur={() => setFocused(null)}
                      style={{
                        ...inputStyle('service'),
                        cursor: 'pointer',
                        appearance: 'none',
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1L6 6L11 1' stroke='%2322D3EE' stroke-width='1.5' stroke-linecap='round' fill='none'/%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 16px center',
                        paddingRight: '40px',
                      }}
                    >
                      <option value="" style={{ background: '#050810' }}>Select a service</option>
                      <option value="performance" style={{ background: '#050810' }}>Performance Marketing</option>
                      <option value="seo" style={{ background: '#050810' }}>SEO & Organic Growth</option>
                      <option value="brand" style={{ background: '#050810' }}>Brand Identity & Design</option>
                      <option value="social" style={{ background: '#050810' }}>Social Media Intelligence</option>
                      <option value="email" style={{ background: '#050810' }}>Email & CRM Automation</option>
                      <option value="analytics" style={{ background: '#050810' }}>Analytics & Reporting</option>
                      <option value="full" style={{ background: '#050810' }}>Full-Service Package</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label style={labelStyle}>Tell Us About Your Goals *</label>
                  <textarea
                    name="message"
                    placeholder="Describe your brand, current challenges, and what success looks like for you..."
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocused('message')}
                    onBlur={() => setFocused(null)}
                    required
                    rows={5}
                    style={{ ...inputStyle('message'), resize: 'vertical', minHeight: '130px' }}
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    background: 'linear-gradient(135deg, #22D3EE, #0EA5C9)',
                    color: '#050810',
                    border: 'none',
                    padding: '15px',
                    borderRadius: '10px',
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    letterSpacing: '0.05em',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 0 30px rgba(34,211,238,0.2)',
                    fontFamily: 'Syne, sans-serif',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 40px rgba(34,211,238,0.4)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 0 30px rgba(34,211,238,0.2)' }}>
                  Send Message →
                </button>

                <p style={{ fontSize: '0.75rem', color: 'rgba(248,250,255,0.3)', textAlign: 'center' }}>
                  No spam. No unsolicited pitches. Your privacy is protected.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  )
}