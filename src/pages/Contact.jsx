import React, { useEffect, useState } from 'react'
import './Contact.css'

const useScrollReveal = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )
    document.querySelectorAll('.reveal-item').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

const Contact = () => {
  useScrollReveal()
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => { setLoading(false); setSubmitted(true) }, 1500)
  }

  return (
    <div className="contact-page">

      <section className="contact-hero">
        <div className="contact-hero-bg"></div>
        <div className="container contact-hero-inner">
          <p className="section-label reveal-item">Contact Us</p>
          <h1 className="contact-hero-heading reveal-item">Let's Grow Your<br /><span className="text-gradient">Brand Together</span></h1>
          <p className="contact-hero-sub reveal-item">Tell us about your brand and goals. We'll get back to you within 24 hours with ideas.</p>
        </div>
      </section>

      <section className="contact-section section-pad">
        <div className="container">
          <div className="contact-grid">

            <div className="contact-info">
              <div className="info-block reveal-item">
                <div className="info-owl-wrap">
                  <img src="/owl.png" alt="ADNEXAa" className="info-owl animate-float" />
                </div>
                <h2>We'd Love to Hear From You</h2>
                <p>Whether you're starting from scratch or looking to scale what's already working — we're here to help you think it through.</p>
              </div>

              <div className="contact-details">
                {[
                  { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.82 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.73 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>, label: 'Call Us', value: '+91 00000 00000' },
                  { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>, label: 'Email Us', value: 'hello@adnexaa.com' },
                  { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>, label: 'Location', value: 'India — Remote Friendly' },
                ].map((item, i) => (
                  <div className="contact-detail-item reveal-item" key={i} style={{ transitionDelay: `${i * 80}ms` }}>
                    <div className="detail-icon">{item.icon}</div>
                    <div>
                      <span className="detail-label">{item.label}</span>
                      <strong className="detail-value">{item.value}</strong>
                    </div>
                  </div>
                ))}
              </div>

              <div className="contact-socials reveal-item">
                <p className="socials-label">Follow Along</p>
                <div className="socials-row">
                  {[
                    { name: 'Instagram', href: 'https://instagram.com', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none"/></svg> },
                    { name: 'LinkedIn', href: 'https://linkedin.com', icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7H10V9h4v2a6 6 0 0 1 2-3z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg> },
                    { name: 'X', href: 'https://twitter.com', icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg> },
                    { name: 'Facebook', href: 'https://facebook.com', icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg> },
                  ].map((s) => (
                    <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="contact-social-link" aria-label={s.name}>
                      {s.icon}<span>{s.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="contact-form-wrap reveal-item" style={{ transitionDelay: '0.15s' }}>
              {submitted ? (
                <div className="form-success glass-card">
                  <div className="success-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  <h3>Message Sent!</h3>
                  <p>Thanks for reaching out. We'll get back to you within 24 hours with thoughts and next steps.</p>
                  <button className="btn-outline" onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', service: '', message: '' }) }}>Send Another Message</button>
                </div>
              ) : (
                <form className="contact-form glass-card" onSubmit={handleSubmit}>
                  <h3 className="form-heading">Send Us a Message</h3>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Full Name <span>*</span></label>
                      <input type="text" id="name" name="name" value={form.name} onChange={handleChange} placeholder="Your full name" required />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email Address <span>*</span></label>
                      <input type="email" id="email" name="email" value={form.email} onChange={handleChange} placeholder="hello@yourcompany.com" required />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number</label>
                      <input type="tel" id="phone" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 00000 00000" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="service">Service Interest</label>
                      <select id="service" name="service" value={form.service} onChange={handleChange}>
                        <option value="">Select a service</option>
                        <option value="performance">Performance Marketing</option>
                        <option value="social">Social Media Marketing</option>
                        <option value="creative">Creative &amp; Design</option>
                        <option value="seo">SEO</option>
                        <option value="branding">Branding</option>
                        <option value="other">Other / Not Sure</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Your Message <span>*</span></label>
                    <textarea id="message" name="message" value={form.message} onChange={handleChange} placeholder="Tell us about your brand, goals, and what you're looking for..." rows={5} required />
                  </div>
                  <button type="submit" className="btn-primary form-submit" disabled={loading}>
                    {loading ? (<><div className="btn-spinner"></div>Sending...</>) : (<>Send Message<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg></>)}
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

    </div>
  )
}

export default Contact