'use client'
import { useState } from 'react'

export default function OnCampusRegister() {
  const [form, setForm] = useState({
    teamName: '',
    member1: { name: '', email: '', phone: '' },
    member2: { name: '', email: '', phone: '' },
    member3: { name: '', email: '', phone: '' },
    member4: { name: '', email: '', phone: '' },
    ideaTitle: '',
    ideaSummary: '',
    leadEmail: ''
  })
  const [status, setStatus] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/on-campus', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if (res.ok) {
        setStatus('success')
        setForm({
          teamName: '',
          member1: { name: '', email: '', phone: '' },
          member2: { name: '', email: '', phone: '' },
          member3: { name: '', email: '', phone: '' },
          member4: { name: '', email: '', phone: '' },
          ideaTitle: '',
          ideaSummary: '',
          leadEmail: ''
        })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const updateMember = (memberIndex, field, value) => {
    setForm(f => ({
      ...f,
      [`member${memberIndex}`]: { ...f[`member${memberIndex}`], [field]: value }
    }))
  }

  return (
    <>
      <section style={{ padding: '10rem 3rem 6rem', background: 'var(--deep)', textAlign: 'center' }}>
        <p className="section-tag">On-Campus Registration</p>
        <h1 className="section-title" style={{ fontSize: 'clamp(2.5rem,7vw,4.5rem)' }}>
          Register Your <em style={{ color: 'var(--pink)' }}>Team</em>
        </h1>
        <p style={{ color: '#888', fontSize: '1.2rem', maxWidth: '600px', margin: '1.5rem auto 4rem', lineHeight: 1.7 }}>
          Teams of 3-4 students. One lead contact. Short pitch idea. Registration closes Feb 28.
        </p>
      </section>

      <section style={{ padding: '6rem 3rem', maxWidth: '900px', margin: '0 auto' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Team Info */}
          <div style={{ background: '#111', padding: '2.5rem', borderRadius: '12px', border: '1px solid #222' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem', color: '#f5f0f2' }}>Team Details</h3>
            <div>
              <label>Team Name</label>
              <input 
                required 
                placeholder="Impact Innovators" 
                value={form.teamName} 
                onChange={e => setForm(f => ({ ...f, teamName: e.target.value }))} 
              />
            </div>
            <div>
              <label>Lead Contact Email (you)</label>
              <input 
                type="email" 
                required 
                placeholder="lead@team.com" 
                value={form.leadEmail} 
                onChange={e => setForm(f => ({ ...f, leadEmail: e.target.value }))} 
              />
            </div>
          </div>

          {/* Team Members */}
          <div style={{ background: '#111', padding: '2.5rem', borderRadius: '12px', border: '1px solid #222' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem', color: '#f5f0f2' }}>Team Members (3-4 required)</h3>
            {[1,2,3,4].map(i => (
              <div key={i} style={{ marginBottom: '1.5rem', padding: '1.5rem', background: 'rgba(255,45,120,0.05)', borderRadius: '8px', border: '1px solid rgba(255,45,120,0.2)' }}>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--pink)' }}>Member {i}</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label>Name</label>
                    <input 
                      required 
                      placeholder={`Member ${i} Name`} 
                      value={form[`member${i}`].name} 
                      onChange={e => updateMember(i, 'name', e.target.value)} 
                    />
                  </div>
                  <div>
                    <label>Email</label>
                    <input 
                      type="email" 
                      required 
                      placeholder={`member${i}@college.edu`} 
                      value={form[`member${i}`].email} 
                      onChange={e => updateMember(i, 'email', e.target.value)} 
                    />
                  </div>
                  <div>
                    <label>Phone (optional)</label>
                    <input 
                      type="tel" 
                      placeholder="+1 (555) 123-4567" 
                      value={form[`member${i}`].phone} 
                      onChange={e => updateMember(i, 'phone', e.target.value)} 
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Idea */}
          <div style={{ background: '#111', padding: '2.5rem', borderRadius: '12px', border: '1px solid #222' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem', color: '#f5f0f2' }}>Your Idea</h3>
            <div>
              <label>Idea Title</label>
              <input 
                required 
                placeholder="Sustainable Waste Management for College Campus" 
                value={form.ideaTitle} 
                onChange={e => setForm(f => ({ ...f, ideaTitle: e.target.value }))} 
              />
            </div>
            <div>
              <label>100-word Summary</label>
              <textarea 
                rows={4} 
                required 
                placeholder="Briefly describe your UN SDG solution. What problem? How you solve? Target users? Revenue model?" 
                maxLength={200}
                value={form.ideaSummary} 
                onChange={e => setForm(f => ({ ...f, ideaSummary: e.target.value }))} 
              />
              <p style={{ fontSize: '0.8rem', color: '#888', textAlign: 'right', marginTop: '0.2rem' }}>
                {form.ideaSummary.length}/200
              </p>
            </div>
          </div>

          <button 
            type="submit" 
            className="btn-primary" 
            disabled={status === 'loading'}
            style={{ 
              padding: '1.5rem 3rem', 
              fontSize: '1.1rem', 
              width: '100%',
              opacity: status === 'loading' ? 0.7 : 1
            }}
          >
            {status === 'loading' ? 'Registering Team...' : 'Register Team →'}
          </button>

          {status === 'success' && (
            <div style={{ 
              background: 'rgba(0,200,100,0.1)', 
              border: '1px solid rgba(0,200,100,0.3)', 
              borderRadius: '12px', 
              padding: '2rem', 
              color: '#0c6', 
              textAlign: 'center' 
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✓</div>
              <h3 style={{ marginBottom: '0.5rem' }}>Team Registered!</h3>
              <p>We'll review and confirm within 48 hours. Check your email for updates.</p>
            </div>
          )}

          {status === 'error' && (
            <div style={{ 
              background: 'rgba(255,45,120,0.1)', 
              border: '1px solid rgba(255,45,120,0.3)', 
              borderRadius: '12px', 
              padding: '2rem', 
              color: 'var(--pink)', 
              textAlign: 'center' 
            }}>
              Something went wrong. Please try again or email hultprize@college.edu
            </div>
          )}
        </form>
      </section>
    </>
  )
}

