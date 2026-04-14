import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './About.css'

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

const About = () => {
  useScrollReveal()

  const stats = [
    { num: '3+', label: 'Years of Experience' },
    { num: '50+', label: 'Clients Served' },
    { num: '120+', label: 'Projects Completed' },
    { num: '98%', label: 'Client Satisfaction' },
  ]

  const usps = [
    { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>, title: 'Brand Safety First', desc: 'We treat your brand like our own — every decision is made with your reputation in mind.' },
    { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>, title: 'Fast Turnaround', desc: 'Agile workflows mean your campaigns launch faster and adapt quicker to market signals.' },
    { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>, title: 'Transparent Metrics', desc: 'Clear reporting with no jargon — just real numbers that help you make confident decisions.' },
    { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>, title: 'Dedicated Team', desc: 'You get real people who are invested in your goals — not rotating freelancers or bots.' },
  ]

  return (
    <div className="about-page">

      <section className="about-hero">
        <div className="about-hero-bg"></div>
        <div className="container about-hero-inner">
          <div className="about-hero-content">
            <p className="section-label reveal-item">About ADNEXAA</p>
            <h1 className="about-hero-heading reveal-item">We Started With a<br /><span className="text-gradient">Simple Belief</span></h1>
          </div>
          <div className="about-owl-wrap reveal-item">
            <img src="/owl.png" alt="ADNEXAA Owl" className="about-owl animate-float" />
          </div>
        </div>
      </section>

      <section className="story-section section-pad">
        <div className="container">
          <div className="story-inner glass-card reveal-item">
            <div className="story-quote-mark">"</div>
            <div className="story-text">
              <p>At ADNEXAA, we started with a simple belief — every brand deserves to be seen, heard, and remembered.</p>
              <p>We're a small team of creatives, thinkers, and problem-solvers who genuinely enjoy helping businesses grow. We understand how overwhelming digital marketing can feel, especially when nothing seems to work — and that's exactly why we do what we do.</p>
              <p>For us, it's not just about running ads or designing posts. It's about understanding your story, your goals, and building something that actually makes a difference.</p>
              <p className="story-highlight">When you work with ADNEXAA, you're not just hiring an agency — you're partnering with people who care about your growth as much as you do.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mv-section section-pad">
        <div className="mv-bg grid-bg"></div>
        <div className="container">
          <div className="mv-grid">
            <div className="mv-card reveal-item">
              <div className="mv-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/><line x1="2" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22" y2="12"/></svg></div>
              <h2 className="mv-heading">Our Mission</h2>
              <p>To empower businesses of every size with honest, effective digital marketing — strategies that create real impact, not just vanity metrics.</p>
            </div>
            <div className="mv-card reveal-item" style={{ transitionDelay: '0.15s' }}>
              <div className="mv-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg></div>
              <h2 className="mv-heading">Our Vision</h2>
              <p>To be the agency that brands trust to tell their story boldly — a creative and performance partner that grows alongside them for years to come.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="usp-section section-pad">
        <div className="container">
          <div className="section-header">
            <p className="section-label reveal-item">Why Choose Us</p>
            <h2 className="section-title reveal-item">What Sets Us <span className="text-gradient">Apart</span></h2>
          </div>
          <div className="usp-grid">
            {usps.map((usp, i) => (
              <div className="usp-card reveal-item" key={i} style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="usp-icon">{usp.icon}</div>
                <h3 className="usp-title">{usp.title}</h3>
                <p>{usp.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="stats-section section-pad-sm">
        <div className="container">
          <div className="stats-grid">
            {stats.map((s, i) => (
              <div className="stat-card reveal-item" key={i} style={{ transitionDelay: `${i * 80}ms` }}>
                <span className="stat-number">{s.num}</span>
                <span className="stat-label-lg">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta section-pad">
        <div className="container">
          <div className="about-cta-inner glass-card reveal-item">
            <img src="/owl.png" alt="ADNEXAA" className="cta-owl" />
            <div className="about-cta-text">
              <h2>Let's Build Something Worth Remembering</h2>
              <p>Your brand story deserves to be told well. Let's make it happen.</p>
            </div>
            <Link to="/contact" className="btn-primary">Work With Us</Link>
          </div>
        </div>
      </section>

    </div>
  )
}

export default About