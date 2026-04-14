import React, { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import './Services.css'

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

const testimonials = [
  { name: 'Ravi Mehta', role: 'Founder, TechNova India', text: 'ADNEXAa transformed our digital presence completely. Our Google Ads ROAS went from 1.8x to 5.2x in just three months. They actually care about results.', rating: 5 },
  { name: 'Priya Sharma', role: 'Marketing Head, UrbanKart', text: 'The creative team at ADNEXAa is exceptional. Our social media engagement tripled and the branding work they did felt truly premium. Highly recommended.', rating: 5 },
  { name: 'Amit Joshi', role: 'Director, Joshi Real Estate', text: 'We struggled with Meta Ads for a year. ADNEXAa fixed our targeting and creative strategy in weeks. Lead cost dropped by 60%. Worth every rupee.', rating: 5 },
]

const Stars = ({ count }) => (
  <div className="stars">
    {Array.from({ length: count }).map((_, i) => (
      <svg key={i} viewBox="0 0 24 24" fill="currentColor">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ))}
  </div>
)

const Services = () => {
  useScrollReveal()
  const { section } = useParams()

  useEffect(() => {
    if (section) {
      setTimeout(() => {
        const el = document.getElementById(section)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 200)
    } else {
      window.scrollTo(0, 0)
    }
  }, [section])

  return (
    <div className="services-page">

      <section className="services-hero">
        <div className="services-hero-bg"></div>
        <div className="container services-hero-inner">
          <p className="section-label reveal-item">Our Services</p>
          <h1 className="services-hero-heading reveal-item">Helping Brands Grow With<br /><span className="text-gradient">Strategy, Creativity &amp; Performance</span></h1>
          <p className="services-hero-sub reveal-item">Three integrated service categories, built to work together and deliver measurable growth for your brand.</p>
        </div>
      </section>

      <section id="performance" className="service-category section-pad">
        <div className="container">
          <div className="category-header reveal-item">
            <div className="category-num">01</div>
            <div>
              <p className="section-label">Performance Marketing</p>
              <h2 className="category-title">Every Rupee. <span className="text-gradient">Maximum Return.</span></h2>
              <p className="category-desc">Data-driven advertising campaigns engineered to deliver measurable results — targeting the right audience at the right time with the right message.</p>
            </div>
          </div>
          <div className="service-cards-row">
            <div className="svc-card reveal-item">
              <div className="svc-card-top">
                <div className="svc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></div>
                <span className="svc-tag">Search &amp; Display</span>
              </div>
              <h3 className="svc-title">Google Ads</h3>
              <p className="svc-desc">Search, Display, Shopping, and YouTube campaigns strategically built to capture demand, drive traffic, and convert at scale.</p>
              <ul className="svc-list">
                <li>Keyword research &amp; competitive analysis</li>
                <li>Ad copy creation &amp; A/B testing</li>
                <li>Landing page optimization</li>
                <li>Conversion tracking &amp; attribution</li>
                <li>Monthly performance reporting</li>
              </ul>
            </div>
            <div className="svc-card svc-card-featured reveal-item" style={{ transitionDelay: '0.1s' }}>
              <div className="svc-card-top">
                <div className="svc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none"/></svg></div>
                <span className="svc-tag svc-tag-featured">Most Popular</span>
              </div>
              <h3 className="svc-title">Meta Ads</h3>
              <p className="svc-desc">Facebook and Instagram campaigns built for brand awareness, lead generation, and e-commerce sales — creatives that stop the scroll.</p>
              <ul className="svc-list">
                <li>Audience research &amp; lookalike targeting</li>
                <li>Creative strategy &amp; design</li>
                <li>Retargeting &amp; funnel optimization</li>
                <li>ROAS optimization &amp; scaling</li>
                <li>Weekly insights &amp; reporting</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="social" className="service-category service-category-alt section-pad">
        <div className="category-alt-bg grid-bg"></div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="category-header reveal-item">
            <div className="category-num">02</div>
            <div>
              <p className="section-label">Social Media Marketing</p>
              <h2 className="category-title">Visibility That <span className="text-gradient">Compounds.</span></h2>
              <p className="category-desc">Long-term brand equity through organic growth, consistent messaging, and search visibility that keeps working long after the campaign ends.</p>
            </div>
          </div>
          <div className="service-cards-row service-cards-3">
            {[
              { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>, tag: 'Organic Growth', title: 'SEO', desc: 'On-page, off-page, and technical SEO strategies that improve your rankings and drive consistent organic traffic over time.', points: ['Technical SEO audits', 'Content optimization', 'Link building strategy', 'Local SEO'] },
              { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>, tag: 'Brand Identity', title: 'Branding', desc: 'From logo to brand guidelines — we craft visual identities that communicate your values clearly and consistently across every touchpoint.', points: ['Logo design', 'Brand guidelines', 'Visual identity system', 'Brand voice &amp; tone'] },
              { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>, tag: 'Content', title: 'Content Strategy', desc: 'Calendars, copy, and content plans that keep your audience engaged and your brand top of mind across all social platforms.', points: ['Content calendar planning', 'Copywriting &amp; captions', 'Platform-specific strategy', 'Performance analysis'] },
            ].map((svc, i) => (
              <div className="svc-card reveal-item" key={i} style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="svc-card-top">
                  <div className="svc-icon">{svc.icon}</div>
                  <span className="svc-tag">{svc.tag}</span>
                </div>
                <h3 className="svc-title">{svc.title}</h3>
                <p className="svc-desc">{svc.desc}</p>
                <ul className="svc-list">{svc.points.map((pt, j) => <li key={j} dangerouslySetInnerHTML={{ __html: pt }} />)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="creative" className="service-category section-pad">
        <div className="container">
          <div className="category-header reveal-item">
            <div className="category-num">03</div>
            <div>
              <p className="section-label">Creative &amp; Design</p>
              <h2 className="category-title">Visuals That <span className="text-gradient">Stop the Scroll.</span></h2>
              <p className="category-desc">Bold, strategic creative work that brings your brand to life — design and motion that makes every impression count.</p>
            </div>
          </div>
          <div className="service-cards-row">
            {[
              { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>, tag: 'Visual Design', title: 'Graphic Designing', desc: 'Social media creatives, marketing collateral, presentations, and packaging — design that communicates your brand with precision and flair.', points: ['Social media graphics', 'Marketing collateral', 'Presentation design', 'Print &amp; packaging'] },
              { icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>, tag: 'Motion', title: 'Video Editing', desc: 'Reels, ads, brand films, and product videos — edited and optimised for maximum engagement across Instagram, YouTube, and beyond.', points: ['Social media reels', 'Ad video editing', 'Brand films', 'Motion graphics &amp; transitions'] },
            ].map((svc, i) => (
              <div className="svc-card reveal-item" key={i} style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="svc-card-top">
                  <div className="svc-icon">{svc.icon}</div>
                  <span className="svc-tag">{svc.tag}</span>
                </div>
                <h3 className="svc-title">{svc.title}</h3>
                <p className="svc-desc">{svc.desc}</p>
                <ul className="svc-list">{svc.points.map((pt, j) => <li key={j} dangerouslySetInnerHTML={{ __html: pt }} />)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonials-section section-pad">
        <div className="testimonials-bg"></div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-header">
            <p className="section-label reveal-item">Client Stories</p>
            <h2 className="section-title reveal-item">Results That <span className="text-gradient">Speak</span></h2>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <div className="testimonial-card glass-card reveal-item" key={i} style={{ transitionDelay: `${i * 100}ms` }}>
                <Stars count={t.rating} />
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <div className="author-avatar">{t.name.charAt(0)}</div>
                  <div><strong>{t.name}</strong><span>{t.role}</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="services-cta section-pad">
        <div className="container">
          <div className="services-cta-inner reveal-item">
            <img src="/owl.png" alt="ADNEXAa" className="services-cta-owl animate-float" />
            <h2>Ready to Accelerate Your Brand?</h2>
            <p>Let's build a custom strategy around your goals — no cookie-cutter packages.</p>
            <Link to="/contact" className="btn-primary">Start the Conversation</Link>
          </div>
        </div>
      </section>

    </div>
  )
}

export default Services