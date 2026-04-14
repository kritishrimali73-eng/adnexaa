import React, { useEffect, useState } from 'react'
import './Blog.css'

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

const posts = [
  { category: 'Performance Marketing', title: "Why Your Google Ads Aren't Converting (And How to Fix It)", excerpt: "Most brands waste 40% of their ad budget on broad targeting and weak landing pages. Here's the exact framework we use to diagnose and fix underperforming campaigns.", date: 'March 10, 2026', readTime: '6 min read', color: '#22D3EE' },
  { category: 'Social Media', title: "The Meta Ads Funnel Strategy That 3x'd Our Client's ROAS", excerpt: "A cold-to-conversion funnel using awareness reels, retargeting carousels, and dynamic product ads — broken down step by step.", date: 'February 28, 2026', readTime: '8 min read', color: '#0ea5e9' },
  { category: 'Branding', title: 'What Makes a Brand Instantly Recognisable in a Noisy Market', excerpt: 'Consistency, contrast, and character. We break down the three pillars of brand memorability with real examples from brands that nailed it.', date: 'February 14, 2026', readTime: '5 min read', color: '#38bdf8' },
  { category: 'SEO', title: "Local SEO in 2026: What's Changed and What Still Works", excerpt: "Google's local pack has evolved dramatically. Here's what actually drives local rankings today — and what outdated tactics to stop wasting time on.", date: 'January 30, 2026', readTime: '7 min read', color: '#22D3EE' },
  { category: 'Creative', title: 'Designing for Conversion: The Psychology Behind High-Performing Ad Creatives', excerpt: 'Color, contrast, hierarchy, and motion — the design principles that separate creatives that scroll past from creatives that drive action.', date: 'January 18, 2026', readTime: '6 min read', color: '#67e8f9' },
  { category: 'Content Strategy', title: 'Building a 90-Day Content Calendar That Actually Grows Your Audience', excerpt: 'A repeatable framework for planning content that serves the algorithm and builds genuine community — without burning out your team.', date: 'January 5, 2026', readTime: '5 min read', color: '#0ea5e9' },
]

const faqs = [
  { q: 'How long before we see results from digital marketing?', a: 'It depends on the channel. Paid ads (Google/Meta) can generate results within days to weeks. SEO typically shows meaningful progress in 3–6 months. Branding is a long-term investment — but when done right, it compounds significantly over time.' },
  { q: 'What is your minimum budget for ad campaigns?', a: "We recommend a minimum monthly ad spend of ₹15,000–₹20,000 for meaningful data and results. Our management fee is separate from the ad spend. We'll suggest the right budget based on your goals during the initial consultation." },
  { q: 'Do you work with small businesses and startups?', a: "Absolutely. Some of our best work has been with early-stage brands. We offer flexible engagement models and enjoy the challenge of making limited budgets work hard through smarter strategy." },
  { q: 'What makes ADNEXAa different from other agencies?', a: "We're a small team that takes a limited number of clients at a time — so you're never an afterthought. Every strategy is custom-built, every campaign is actively managed, and you'll always speak directly to the person doing the work." },
  { q: 'Do you offer one-time projects or only monthly retainers?', a: "Both. We offer project-based engagements (like brand identity, one-time ad setups, video editing) as well as monthly retainers for ongoing management. We'll recommend what makes sense for your situation." },
  { q: 'How do you report on campaign performance?', a: "You'll receive weekly performance snapshots and detailed monthly reports covering key metrics, insights, and recommendations. We also set up live dashboards so you can check in anytime." },
]

const Blog = () => {
  useScrollReveal()
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <div className="blog-page">

      <section className="blog-hero">
        <div className="blog-hero-bg"></div>
        <div className="container blog-hero-inner">
          <p className="section-label reveal-item">Insights &amp; Work</p>
          <h1 className="blog-hero-heading reveal-item">Ideas, Strategies &amp;<br /><span className="text-gradient">Real Results</span></h1>
          <p className="blog-hero-sub reveal-item">Practical insights on digital marketing, brand building, and growth strategies from the ADNEXAA team.</p>
        </div>
      </section>

      <section className="blog-section section-pad">
        <div className="container">
          <div className="blog-grid">
            {posts.map((post, i) => (
              <article className="blog-card reveal-item" key={i} style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
                <div className="blog-card-visual" style={{ '--post-color': post.color }}>
                  <div className="blog-visual-inner">
                    <img src="/owl.png" alt="" className="blog-owl-bg" />
                    <span className="blog-category-tag">{post.category}</span>
                  </div>
                </div>
                <div className="blog-card-content">
                  <div className="blog-meta">
                    <span>{post.date}</span><span className="meta-dot"></span><span>{post.readTime}</span>
                  </div>
                  <h2 className="blog-title">{post.title}</h2>
                  <p className="blog-excerpt">{post.excerpt}</p>
                  <button className="blog-read-btn">
                    Read Article
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="faq-section section-pad">
        <div className="faq-bg grid-bg"></div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-header">
            <p className="section-label reveal-item">FAQ</p>
            <h2 className="section-title reveal-item">Frequently Asked <span className="text-gradient">Questions</span></h2>
          </div>
          <div className="faq-list">
            {faqs.map((faq, i) => (
              <div className={`faq-item reveal-item ${openFaq === i ? 'open' : ''}`} key={i} style={{ transitionDelay: `${i * 60}ms` }}>
                <button className="faq-question" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span>{faq.q}</span>
                  <div className="faq-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="6 9 12 15 18 9"/></svg>
                  </div>
                </button>
                <div className="faq-answer"><p>{faq.a}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}

export default Blog