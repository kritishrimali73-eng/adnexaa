import React, { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Home.css'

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
      { threshold: 0.12 }
    )
    document.querySelectorAll('.reveal-item').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

const ServiceCard = ({ icon, title, desc, section, delay }) => {
  const navigate = useNavigate()
  return (
    <div
      className="service-card reveal-item"
      style={{ transitionDelay: `${delay}ms` }}
      onClick={() => navigate(`/services#${section}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && navigate(`/services#${section}`)}
    >
      <div className="card-icon">{icon}</div>
      <h3 className="card-title">{title}</h3>
      <p className="card-desc">{desc}</p>
      <span className="card-arrow">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </span>
    </div>
  )
}

const Home = () => {
  useScrollReveal()

  return (
    <div className="home-page">

      <section className="hero grid-bg">
        <div className="hero-bg-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
        <div className="container hero-inner">
          <div className="hero-content">
            <div className="hero-label animate-fade-up" style={{ animationDelay: '0.1s' }}>
              <span className="pulse-dot"></span>
              Advertising Nexus Accelerator
            </div>
            <h1 className="hero-heading animate-fade-up" style={{ animationDelay: '0.25s' }}>
              We Build Brands<br />
              <span className="text-gradient">That Get Noticed.</span>
            </h1>
            <p className="hero-subtext animate-fade-up" style={{ animationDelay: '0.4s' }}>
              Performance marketing, social media strategy, and bold creative design — all under one roof, crafted to grow your brand with intention.
            </p>
            <div className="hero-actions animate-fade-up" style={{ animationDelay: '0.55s' }}>
              <Link to="/contact" className="btn-primary">Start Your Growth</Link>
              <Link to="/services" className="btn-outline">Our Services</Link>
            </div>
            <div className="hero-stats animate-fade-up" style={{ animationDelay: '0.7s' }}>
              <div className="stat"><span className="stat-num">50+</span><span className="stat-label">Clients Served</span></div>
              <div className="stat-divider"></div>
              <div className="stat"><span className="stat-num">3x</span><span className="stat-label">Avg. ROI Boost</span></div>
              <div className="stat-divider"></div>
              <div className="stat"><span className="stat-num">100%</span><span className="stat-label">Dedicated Teams</span></div>
            </div>
          </div>
          <div className="hero-visual animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <div className="owl-ring ring-1"></div>
            <div className="owl-ring ring-2"></div>
            <div className="owl-container animate-float">
              <img src="/owl.png" alt="ADNEXAa Owl" className="hero-owl" />
            </div>
          </div>
        </div>
        <div className="hero-scroll-hint">
          <div className="scroll-line"></div>
          <span>Scroll</span>
        </div>
      </section>

      <section className="services-overview section-pad">
        <div className="container">
          <div className="section-header reveal-item">
            <p className="section-label">What We Do</p>
            <h2 className="section-title">Three Pillars of <span className="text-gradient">Brand Growth</span></h2>
            <p className="section-sub">From data-driven ad campaigns to creative storytelling — we cover every angle of your brand's digital presence.</p>
          </div>
          <div className="services-grid">
            <ServiceCard delay={0} section="performance"
              icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>}
              title="Performance Marketing"
              desc="Targeted Google and Meta ad campaigns engineered to maximize your return on every rupee spent. Data-first, results-driven."
            />
            <ServiceCard delay={100} section="social"
              icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>}
              title="Social Media Marketing"
              desc="SEO, branding, and content strategies that make your business impossible to ignore across all digital platforms."
            />
            <ServiceCard delay={200} section="creative"
              icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>}
              title="Creative &amp; Design"
              desc="Graphic design and video editing that tells your brand story with visual flair — aesthetics that stop the scroll."
            />
          </div>
        </div>
      </section>

      <section className="why-section section-pad">
        <div className="why-bg"></div>
        <div className="container why-inner">
          <div className="why-visual reveal-item">
            <div className="why-card glass-card">
              <div className="why-card-owl"><img src="/owl.png" alt="ADNEXAa" /></div>
              <div className="why-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
                <span>Your Growth, Our Mission</span>
              </div>
              <div className="why-dots">
                <span className="dot dot-cyan"></span>
                <span className="dot dot-navy"></span>
                <span className="dot dot-white"></span>
              </div>
            </div>
          </div>
          <div className="why-content">
            <p className="section-label reveal-item">Why ADNEXAa</p>
            <h2 className="section-title reveal-item">A Partner That Cares<br /><span className="text-gradient">About Your Story</span></h2>
            <p className="why-text reveal-item">We don't believe in cookie-cutter campaigns. Every brand has a unique story, and we take the time to understand yours — then build a strategy that makes it resonate.</p>
            <div className="why-points">
              {[
                { label: 'Strategy-First Thinking', desc: 'Every campaign begins with deep research and clear objectives.' },
                { label: 'Transparent Reporting', desc: 'Real-time dashboards and honest reporting — no fluff, just data.' },
                { label: 'Agile & Adaptive', desc: 'We pivot fast when markets shift, keeping your brand ahead.' },
                { label: 'Creative + Performance', desc: 'Beautiful creatives backed by sharp analytics. Both sides matter.' },
              ].map((pt, i) => (
                <div className="why-point reveal-item" key={i} style={{ transitionDelay: `${i * 80}ms` }}>
                  <div className="point-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  <div>
                    <strong>{pt.label}</strong>
                    <p>{pt.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="reveal-item">
              <Link to="/about" className="btn-primary" style={{ marginTop: '2rem', display: 'inline-flex' }}>Learn More About Us</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="cta-glow"></div>
        <div className="container cta-inner reveal-item">
          <div className="cta-text">
            <h2>Ready to Grow Your Brand?</h2>
            <p>Let's talk strategy. No commitments — just clarity.</p>
          </div>
          <Link to="/contact" className="btn-primary cta-btn">Get a Free Consultation</Link>
        </div>
      </section>

    </div>
  )
}

export default Home