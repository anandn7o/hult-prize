'use client'
import { useState } from 'react'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      if (res.ok) { setStatus('success'); setForm({ name: '', email: '', subject: '', message: '' }) }
      else setStatus('error')
    } catch { setStatus('error') }
  }

  return (
    <>
      <section style={{ padding: '10rem 3rem 5rem', background: 'var(--deep)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,45,120,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,45,120,0.05) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div style={{ position: 'relative' }}>
          <p className="section-tag">Get Involved</p>
          <h1 className="section-title" style={{ fontSize: 'clamp(2.5rem,6vw,5rem)', marginTop: '1rem' }}>
            Join the <em style={{ color: 'var(--pink)' }}>Movement</em>
          </h1>
          <div className="divider" style={{ margin: '1.5rem auto' }} />
          <p style={{ color: '#888', maxWidth: 480, margin: '0 auto', lineHeight: 1.8, fontWeight: 300 }}>
            Whether you're a student, mentor, or partner — we'd love to connect.
          </p>
        </div>
      </section>

      <section style={{ padding: '6rem 3rem', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '5rem', alignItems: 'start' }}>
          {/* Info */}
          <div>
            <p className="section-tag">Contact Info</p>
            <h2 className="section-title" style={{ fontSize: 'clamp(1.8rem,3.5vw,2.5rem)', marginTop: '0.8rem' }}>
              Let's Build <em style={{ color: 'var(--pink)' }}>Together</em>
            </h2>
            <div className="divider" />
            <p style={{ color: '#888', lineHeight: 1.8, fontWeight: 300, marginBottom: '2rem' }}>
              Have a question, an idea, or want to get involved? Drop us a message and someone from the team will get back to you within 48 hours.
            </p>
            {[
              { icon: '📧', label: 'Email', value: 'hultprize@college.edu' },
              { icon: '📍', label: 'Location', value: 'Student Union, Block C' },
              { icon: '🕐', label: 'Meetings', value: 'Every Wednesday, 6 PM' },
              { icon: '📱', label: 'Instagram', value: '@hultprize_chapter' },
            ].map(({ icon, label, value }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.2rem' }}>
                <div style={{
                  width: 44, height: 44, background: 'rgba(255,45,120,0.1)', border: '1px solid rgba(255,45,120,0.25)',
                  borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem', flexShrink: 0,
                }}>{icon}</div>
                <div>
                  <p style={{ fontSize: '0.7rem', color: 'var(--pink)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>{label}</p>
                  <p style={{ fontSize: '0.9rem', color: '#ccc', marginTop: '0.1rem' }}>{value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.2rem' }}>
                <div>
                  <label>Full Name</label>
                  <input placeholder="Your name" required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                </div>
                <div>
                  <label>Email</label>
                  <input type="email" placeholder="your@email.com" required value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                </div>
              </div>
              <div>
                <label>I am a...</label>
                <select value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}>
                  <option value="">Select one</option>
                  <option>Student looking to join</option>
                  <option>Alumni / Mentor</option>
                  <option>Industry Partner</option>
                  <option>Media / Press</option>
                  <option>Just curious!</option>
                </select>
              </div>
              <div>
                <label>Message</label>
                <textarea rows={5} placeholder="Tell us about yourself or your idea..." required value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} />
              </div>

              <button type="submit" className="btn-primary" disabled={status === 'loading'}
                style={{ width: '100%', textAlign: 'center', opacity: status === 'loading' ? 0.7 : 1 }}>
                {status === 'loading' ? 'Sending...' : 'Send Message →'}
              </button>

              {status === 'success' && (
                <div style={{ background: 'rgba(0,200,100,0.1)', border: '1px solid rgba(0,200,100,0.3)', borderRadius: '3px', padding: '1rem', color: '#0c6', fontSize: '0.9rem', textAlign: 'center' }}>
                  ✓ Message sent! We'll get back to you within 48 hours.
                </div>
              )}
              {status === 'error' && (
                <div style={{ background: 'rgba(255,45,120,0.1)', border: '1px solid rgba(255,45,120,0.3)', borderRadius: '3px', padding: '1rem', color: 'var(--pink)', fontSize: '0.9rem', textAlign: 'center' }}>
                  Something went wrong. Please try emailing us directly.
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
