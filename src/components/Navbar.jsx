import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 100,
        padding: '0 5vw',
        height: '72px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'all 0.4s ease',
        background: scrolled
          ? 'rgba(5, 8, 16, 0.85)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(34,211,238,0.1)' : '1px solid transparent',
      }}>
        {/* Logo */}
        <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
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
            <path d="M11 9 L9.5 7 L12 8.5" stroke="#22D3EE" strokeWidth="0.8" strokeLinejoin="round" fill="none" />
            <path d="M21 9 L22.5 7 L20 8.5" stroke="#22D3EE" strokeWidth="0.8" strokeLinejoin="round" fill="none" />
          </svg>
          <span style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 800,
            fontSize: '1.35rem',
            letterSpacing: '0.08em',
            background: 'linear-gradient(90deg, #F8FAFF 0%, #22D3EE 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>ADNEXA</span>
        </NavLink>

        {/* Desktop Links */}
        <div style={{
          display: 'flex',
          gap: '2.5rem',
          alignItems: 'center',
        }} className="desktop-nav">
          {[
            { to: '/', label: 'Home' },
            { to: '/about', label: 'About' },
            { to: '/services', label: 'Services' },
            { to: '/contact', label: 'Contact' },
          ].map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              style={({ isActive }) => ({
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '0.9rem',
                fontWeight: 500,
                letterSpacing: '0.05em',
                color: isActive ? '#22D3EE' : 'rgba(248,250,255,0.7)',
                transition: 'color 0.25s ease',
                position: 'relative',
                padding: '4px 0',
              })}
              onMouseEnter={e => { if (!e.currentTarget.classList.contains('active')) e.currentTarget.style.color = '#F8FAFF' }}
              onMouseLeave={e => { if (!e.currentTarget.classList.contains('active')) e.currentTarget.style.color = 'rgba(248,250,255,0.7)' }}
            >
              {label}
            </NavLink>
          ))}
          <NavLink to="/contact">
            <button style={{
              background: 'transparent',
              border: '1.5px solid #22D3EE',
              color: '#22D3EE',
              padding: '8px 22px',
              borderRadius: '6px',
              fontSize: '0.85rem',
              fontWeight: 600,
              letterSpacing: '0.06em',
              transition: 'all 0.25s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = '#22D3EE'
              e.currentTarget.style.color = '#050810'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.color = '#22D3EE'
            }}>
              Get Started
            </button>
          </NavLink>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: 'none',
            border: 'none',
            display: 'none',
            flexDirection: 'column',
            gap: '5px',
            padding: '4px',
          }}
          className="hamburger"
          aria-label="Menu"
        >
          {[0, 1, 2].map(i => (
            <span key={i} style={{
              display: 'block',
              width: '22px',
              height: '2px',
              background: '#22D3EE',
              borderRadius: '2px',
              transition: 'all 0.3s ease',
              transform: menuOpen
                ? i === 0 ? 'rotate(45deg) translate(5px, 5px)'
                  : i === 1 ? 'scaleX(0)'
                    : 'rotate(-45deg) translate(5px, -5px)'
                : 'none',
            }} />
          ))}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div style={{
        position: 'fixed',
        top: '72px',
        left: 0, right: 0,
        zIndex: 99,
        background: 'rgba(5,8,16,0.97)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(34,211,238,0.12)',
        padding: menuOpen ? '2rem 5vw' : '0 5vw',
        maxHeight: menuOpen ? '320px' : '0',
        overflow: 'hidden',
        transition: 'all 0.4s ease',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
      }}>
        {[
          { to: '/', label: 'Home' },
          { to: '/about', label: 'About' },
          { to: '/services', label: 'Services' },
          { to: '/contact', label: 'Contact' },
        ].map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            style={({ isActive }) => ({
              fontSize: '1.1rem',
              fontWeight: 600,
              color: isActive ? '#22D3EE' : 'rgba(248,250,255,0.8)',
              fontFamily: 'Syne, sans-serif',
              letterSpacing: '0.05em',
            })}
          >
            {label}
          </NavLink>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </>
  )
}