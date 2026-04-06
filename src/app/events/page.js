"use client"

import { useState, useEffect } from 'react'
import { format } from 'date-fns'

const PLACEHOLDER = [
  { _id: '1', title: 'Impact Hackathon 2025', type: 'Hackathon', date: '2025-04-05', location: 'Innovation Hub', description: '48 hours to build solutions for real social challenges. Teams compete for seed funding and mentorship from industry leaders.', isUpcoming: true, emoji: '🏆' },
  { _id: '2', title: 'Founder Fireside Talk', type: 'Talk', date: '2025-03-28', location: 'Auditorium B', description: 'Intimate conversations with founders who have scaled impact-driven startups from zero to millions of users worldwide.', isUpcoming: true, emoji: '🎤' },
  { _id: '3', title: 'Business Model Canvas Lab', type: 'Workshop', date: '2025-04-12', location: 'Room 204', description: 'A hands-on workshop for building and validating your startup business model from scratch with expert guidance.', isUpcoming: true, emoji: '📚' },
  { _id: '4', title: 'SDG Challenge Sprint', type: 'Competition', date: '2025-05-01', location: 'Main Hall', description: 'Teams pitch solutions to UN Sustainable Development Goals in a fast-paced competition format.', isUpcoming: true, emoji: '🌍' },
  { _id: '5', title: 'Design Thinking Bootcamp', type: 'Workshop', date: '2024-12-10', location: 'Lab 3', description: 'An intensive 2-day bootcamp on human-centered design thinking methodologies.', isUpcoming: false, emoji: '🎨' },
  { _id: '6', title: 'Annual Pitch Day 2024', type: 'Competition', date: '2024-11-15', location: 'Auditorium A', description: 'Students pitched their social ventures to a panel of investors and won funding for development.', isUpcoming: false, emoji: '🏅' },
]

export default function EventsPage() {
  const [events, setEvents] = useState(PLACEHOLDER)
  const [selectedYear, setSelectedYear] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchEvents() {
      try {
        const res = await fetch('/api/events')
        if (res.ok) {
          const data = await res.json()
          setEvents(data.length ? data : PLACEHOLDER)
        }
      } catch (error) {
        console.error('fetchEvents failed:', error);
        // Use placeholder
      } finally {
        setLoading(false)
      }
    }
    fetchEvents()
  }, [])

  const getYear = (dateStr) => new Date(dateStr).getFullYear().toString()
  const years = Array.from(new Set(events.map(e => getYear(e.date)))).sort((a,b) => b-a)
  const uniqueYears = ['all', ...years]

  const filterEvents = (evs) => selectedYear === 'all' ? evs : evs.filter(e => getYear(e.date) === selectedYear)

  const upcoming = filterEvents(events.filter(e => e.isUpcoming))
  const past = filterEvents(events.filter(e => !e.isUpcoming))

  if (loading) return <div style={{ padding: '5rem', textAlign: 'center', fontSize: '1.2rem' }}>Loading events...</div>

  return (
    <>
      <section style={{ padding: '10rem 3rem 5rem', background: 'var(--deep)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,45,120,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,45,120,0.05) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div style={{ position: 'relative' }}>
          <p className="section-tag">Calendar</p>
          <h1 className="section-title" style={{ fontSize: 'clamp(2.5rem,6vw,5rem)', marginTop: '1rem' }}>
            Events &amp; <em style={{ color: 'var(--pink)' }}>Workshops</em>
          </h1>
          <div className="divider" style={{ margin: '1.5rem auto' }} />
          <p style={{ color: '#888', maxWidth: 500, margin: '0 auto', lineHeight: 1.8, fontWeight: 300 }}>
            From hackathons to fireside chats — every event is an opportunity to learn, connect, and grow.
          </p>
        </div>
      </section>

      <section style={{ padding: '6rem 3rem', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginBottom: '2rem', flexWrap: 'wrap' }}>
          {uniqueYears.map(year => (
            <button
              key={year}
              onClick={() => setSelectedYear(year)}
              style={{
                padding: '0.5rem 1.2rem',
                background: selectedYear === year ? 'var(--pink)' : '#1e1e1e',
                color: selectedYear === year ? 'white' : '#ccc',
                border: '1px solid #333',
                borderRadius: '25px',
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
                fontWeight: selectedYear === year ? 600 : 400,
  opacity: selectedYear === year ? 1 : 0.7,
                ':hover': { 
                  background: selectedYear === year ? '#e0276f' : '#2a2a2a',
                  opacity: 1 
                }
              }}
            >
              {year === 'all' ? 'All Years' : year}
            </button>
          ))}
        </div>

        <h2 className="section-title" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
          <em style={{ color: 'var(--pink)' }}>Upcoming</em> Events ({selectedYear === 'all' ? '' : selectedYear})
        </h2>
        <div className="divider" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem', marginBottom: '5rem' }}>
          {upcoming.map((ev, i) => <EventCard key={ev._id || i} ev={ev} />)}
        </div>

        <h2 className="section-title" style={{ fontSize: '2rem', marginBottom: '0.5rem', color: '#555' }}>
          Past Events ({selectedYear === 'all' ? '' : selectedYear})
        </h2>
        <div className="divider" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {past.map((ev, i) => <EventCard key={ev._id || i} ev={ev} past />)}
        </div>
      </section>
    </>
  )
}

function EventCard({ ev, past }) {
  const icons = ['🏆', '🎤', '📚', '🌍', '🎯', '🏅', '🎨']
  const gradients = ['#1a0a0f,#161616', '#0a1a1a,#161616', '#1a1a0a,#161616', '#0a0a1a,#161616']
  const gi = Math.abs(ev.title?.length || 0) % gradients.length
  return (
    <div className="card" style={{ overflow: 'hidden', opacity: past ? 0.65 : 1 }}>
      <div style={{
        height: 150,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        position: 'relative',
        ...(ev.coverPhoto && { backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.2)), url(${ev.coverPhoto})` }),
      }}>
        {!ev.coverPhoto && (
          <>
            {ev.emoji || icons[gi]}
            <span style={{
              position: 'absolute', top: '0.8rem', right: '0.8rem', background: past ? '#333' : 'var(--pink)',
              color: '#fff', fontSize: '0.62rem', letterSpacing: '0.1em', textTransform: 'uppercase',
              padding: '0.25rem 0.6rem', borderRadius: '2px',
            }}>{ev.type || 'Event'}</span>
          </>
        )}
      </div>
      <div style={{ padding: '1.4rem' }}>
        <p style={{ fontSize: '0.72rem', color: past ? '#666' : 'var(--pink)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600, marginBottom: '0.4rem' }}>
          {ev.date ? format(new Date(ev.date), 'MMMM d, yyyy') : 'Date TBA'}
        </p>
        <h3 style={{ fontFamily: 'var(--font-playfair,serif)', fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>{ev.title}</h3>
        <p style={{ fontSize: '0.85rem', color: '#888', lineHeight: 1.6 }}>{ev.description}</p>
      </div>
      <div style={{ padding: '1rem 1.4rem', borderTop: '1px solid #1e1e1e', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '0.78rem', color: '#888' }}>📍 {ev.location || 'TBA'}</span>
        {!past && ev.registrationLink && (
          <a href={ev.registrationLink} style={{ fontSize: '0.78rem', color: 'var(--pink)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', textDecoration: 'none' }}>Register →</a>
        )}
      </div>
    </div>
  )
}
