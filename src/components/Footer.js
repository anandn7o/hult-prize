'use client'
import Link from "next/link"

export default function Footer() {
  return (
    <footer style={{
      background: '#080808',
      borderTop: '1px solid #1a1a1a',
      padding: '1rem 3rem',
    }}>
      <div style={{ margin: '0 auto', maxWidth: '1400px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
          <p style={{ color: '#555', fontSize: '0.75rem', margin: 0 }}>© 2025 Hult Prize College Chapter. All rights reserved.</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <p style={{ color: '#555', fontSize: '0.75rem', margin: 0 }}>Developed by Anand Nonia</p>
            <a href="mailto:anandnonia2007@gmail.com" style={{ 
              color: 'var(--pink)', 
              fontSize: '0.75rem', 
              fontWeight: 500, 
              textDecoration: 'none',
              padding: '0.3rem 0.8rem', 
              border: '1px solid var(--pink)', 
              borderRadius: '3px',
              transition: 'all 0.2s'
            }}
            onMouseEnter={e => {
              e.target.style.background = 'var(--pink)';
              e.target.style.color = '#fff';
            }}
            onMouseLeave={e => {
              e.target.style.background = 'transparent';
              e.target.style.color = 'var(--pink)';
            }}
            >✉ Email</a>
          </div>
          <Link href="/admin" style={{ color: '#555', fontSize: '0.72rem', textDecoration: 'none' }}
            onMouseEnter={e => e.target.style.color = 'var(--pink)'}
            onMouseLeave={e => e.target.style.color = '#555'}
          >Admin →</Link>
        </div>
      </div>
    </footer>
  )
}
