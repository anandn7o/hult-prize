'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/events', label: 'Events' },
  { href: '/team', label: 'Team' },
  { href: '/on-campus', label: 'On-Campus' },
  { href: '/live-project', label: 'Live Project' },
  { href: '/stories', label: 'Stories' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 500,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '1.2rem 3rem',
      background: scrolled ? 'rgba(10,10,10,0.92)' : 'rgba(10,10,10,0.5)',
      backdropFilter: 'blur(18px)',
      borderBottom: scrolled ? '1px solid rgba(255,45,120,0.3)' : '1px solid rgba(255,45,120,0.1)',
      transition: 'all 0.3s ease',
    }}>
      <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
        <img src="/images/logo.png" alt="Hult Prize" style={{ height: '28px', width: 'auto' }} />
        <span style={{ fontFamily: 'var(--font-playfair, serif)', fontSize: '1.2rem', fontWeight: 900, color: '#f5f0f2' }}>
          HULT<span style={{ color: 'var(--pink)' }}>.</span>PRIZE
        </span>
      </Link>

      {/* Desktop */}
      <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none', alignItems: 'center' }} className="hide-mobile">
        {links.map(l => {
          if (l.dropdown) {
            return (
              <li key={l.href} style={{ position: 'relative' }}>
                <span style={{ color: '#888', textDecoration: 'none', fontSize: '0.82rem', letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 500, cursor: 'pointer', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = 'var(--pink)'}
                  onMouseLeave={e => e.target.style.color = '#888'}
                >
                  {l.label}
                </span>
                <ul style={{
                  position: 'absolute', top: '100%', left: 0, background: 'rgba(10,10,10,0.98)', 
                  backdropFilter: 'blur(12px)', borderRadius: '8px', listStyle: 'none', 
                  padding: '0.8rem 0', minWidth: '140px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                  opacity: 0, visibility: 'hidden', transform: 'translateY(-10px)', transition: 'all 0.2s ease',
                  border: '1px solid rgba(255,45,120,0.2)'
                }}
                  onMouseEnter={e => { e.target.style.opacity = '1'; e.target.style.visibility = 'visible'; e.target.style.transform = 'translateY(0)'; }}
                  onMouseLeave={e => { e.target.style.opacity = '0'; e.target.style.visibility = 'hidden'; e.target.style.transform = 'translateY(-10px)'; }}
                >
                  {l.subItems.map(sub => (
                    <li key={sub.href}>
                      <Link href={sub.href} style={{ display: 'block', color: '#ccc', textDecoration: 'none', padding: '0.6rem 1.5rem', fontSize: '0.8rem', transition: 'color 0.2s' }}
                        onMouseEnter={e => e.target.style.color = 'var(--pink)'}
                        onMouseLeave={e => e.target.style.color = '#ccc'}
                      >{sub.label}</Link>
                    </li>
                  ))}
                </ul>
              </li>
            )
          }
          return (
            <li key={l.href}>
              <Link href={l.href} style={{ color: '#888', textDecoration: 'none', fontSize: '0.82rem', letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 500, transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = 'var(--pink)'}
                onMouseLeave={e => e.target.style.color = '#888'}
              >{l.label}</Link>
            </li>
          )
        })}
        <li><Link href="/contact" className="btn-primary" style={{ padding: '0.55rem 1.4rem', fontSize: '0.78rem' }}>Apply Now</Link></li>
      </ul>

      {/* Mobile toggle */}
      <button onClick={() => setOpen(!open)} style={{ background: 'none', border: 'none', color: '#f5f0f2', cursor: 'pointer' }} className="show-mobile">
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Mobile menu */}
      {open && (
        <div style={{
          position: 'fixed', top: '64px', left: 0, right: 0, bottom: 0,
          background: '#0a0a0a', display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: '2.5rem', zIndex: 400,
        }}>
          {links.map(l => (
            <div key={l.href} style={{ textAlign: 'center' }}>
              {!l.dropdown ? (
                <Link href={l.href} onClick={() => setOpen(false)} style={{ fontFamily: 'var(--font-playfair,serif)', fontSize: '2rem', fontWeight: 900, color: '#f5f0f2', textDecoration: 'none' }}>
                  {l.label}
                </Link>
              ) : (
                <>
                  <div style={{ fontFamily: 'var(--font-playfair,serif)', fontSize: '1.8rem', fontWeight: 700, color: '#ccc', marginBottom: '0.5rem' }}>
                    {l.label}
                  </div>
                  {l.subItems.map(sub => (
                    <Link key={sub.href} href={sub.href} onClick={() => setOpen(false)} style={{ fontFamily: 'var(--font-mono)', fontSize: '1.2rem', color: '#888', textDecoration: 'none', padding: '0.3rem 1rem', borderRadius: '4px', display: 'inline-block', border: '1px solid rgba(255,45,120,0.3)' }}>
                      {sub.label}
                    </Link>
                  ))}
                </>
              )}
            </div>
          ))}
          <Link href="/contact" className="btn-primary" onClick={() => setOpen(false)}>Apply Now</Link>
        </div>
      )}

      <style>{`
        @media(max-width:768px) { .hide-mobile { display: none !important; } }
        @media(min-width:769px) { .show-mobile { display: none !important; } }
      `}</style>
    </nav>
  )
}
