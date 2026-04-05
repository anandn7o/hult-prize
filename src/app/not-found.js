import Link from 'next/link'

export default function NotFound() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '2rem', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,45,120,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,45,120,0.05) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      <div style={{ position: 'relative' }}>
        <div style={{ fontFamily: 'var(--font-playfair,serif)', fontSize: 'clamp(6rem,20vw,14rem)', fontWeight: 900, lineHeight: 1, color: '#1a1a1a', userSelect: 'none' }}>404</div>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontFamily: 'var(--font-playfair,serif)', fontSize: 'clamp(1.5rem,4vw,2.5rem)', fontWeight: 900, color: 'var(--pink)', fontStyle: 'italic' }}>Lost?</div>
        </div>
      </div>
      <p style={{ color: '#888', fontSize: '1rem', lineHeight: 1.7, maxWidth: 400, marginBottom: '2.5rem', fontWeight: 300 }}>
        This page doesn't exist — but your next big social venture does. Let's get you back on track.
      </p>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Link href="/" className="btn-primary">← Go Home</Link>
        <Link href="/contact" className="btn-outline">Join the Society</Link>
      </div>
    </div>
  )
}
