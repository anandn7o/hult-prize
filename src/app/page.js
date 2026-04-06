import Link from 'next/link'
import { connectDB } from '@/lib/db'
import Event from '@/models/Event'
import { format } from 'date-fns'

async function getUpcomingEvents() {
  try {
    await connectDB()
    const events = await Event.find({ isUpcoming: true }).sort({ date: 1 }).limit(3).lean()
    return JSON.parse(JSON.stringify(events))
  } catch (error) { 
    console.error('getUpcomingEvents failed:', error);
    return []; 
  }
}

export default async function HomePage() {
  const events = await getUpcomingEvents()

  return (
    <>
      {/* HERO - REDESIGNED */}
      <section style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center',
        padding: '0 3rem 6rem', position: 'relative', overflow: 'hidden',

        gap: '2rem',
        backgroundImage: 'url(/images/team.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        '::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 20% 80%, rgba(255,45,120,0.1) 0%, transparent 50%), rgba(10,10,10,0.85) 0%',
        }
      }}>
        {/* Grid bg */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(255,45,120,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,45,120,0.06) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 50%, black 30%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 50%, black 30%, transparent 100%)',
        }} />
        {/* Blob */}
        <div className="animate-blob" style={{
          position: 'absolute', width: 700, height: 700,
          background: 'radial-gradient(circle, rgba(255,45,120,0.18) 0%, transparent 70%)',
          borderRadius: '50%', top: -150, right: -150, pointerEvents: 'none',
        }} />

        <div style={{ 
          position: 'relative', maxWidth: '800px', width: '100%', 
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem',
          textAlign: 'center'
        }}>
          {/* LOGO ABOVE TEXT - 50% smaller */}
          <img 
            src="/images/logo.png" 
            alt="Hult Prize Logo"
            className="animate-fade-up"
            style={{
              maxHeight: '200px', 
              width: 'auto', 
              height: 'auto',
              filter: 'drop-shadow(0 8px 32px rgba(255,45,120,0.4))',
              animationDelay: '0.1s'
            }}
          />
          {/* TEXT 50% smaller */}
          <div>
            <h1 className="animate-fade-up" style={{
              fontFamily: 'var(--font-playfair,serif)', fontWeight: 900,
              fontSize: 'clamp(1.5rem, 4vw, 3rem)', lineHeight: 1.1,
              letterSpacing: '-0.02em', marginBottom: '1.5rem',
              animationDelay: '0.35s',
            }}>
              Join the world's largest<br />
              <em style={{ color: 'var(--pink)', fontStyle: 'normal' }}>student startup competition</em>
            </h1>
            <Link href="/events" className="btn-primary animate-fade-up" style={{ animationDelay: '0.6s' }}>
              Events → 
            </Link>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div style={{ background: 'var(--pink)', padding: '1rem 0', overflow: 'hidden', whiteSpace: 'nowrap' }}>
        <div className="animate-marquee" style={{ display: 'inline-flex' }}>
          {['Innovation', 'Impact', 'Community', 'Changemakers', 'Disruption', 'Empathy', 'Ventures', 'Leadership',
            'Innovation', 'Impact', 'Community', 'Changemakers', 'Disruption', 'Empathy', 'Ventures', 'Leadership'].map((w, i) => (
            <span key={i} style={{
              fontFamily: 'var(--font-playfair,serif)', fontSize: '1rem', fontWeight: 700,
              fontStyle: 'italic', color: '#fff', padding: '0 2rem', opacity: i % 2 === 1 ? 0.5 : 0.9,
            }}>{i % 2 === 1 ? '✦' : w}</span>
          ))}
        </div>
      </div>

      {/* ABOUT SNIPPET */}
      <section style={{ padding: '7rem 3rem', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '5rem', alignItems: 'center' }}>
          <div>
            <p className="section-tag">Who We Are</p>
            <h2 className="section-title" style={{ fontSize: 'clamp(2rem,4vw,3rem)', marginTop: '0.8rem' }}>
              Building Ventures<br /><em style={{ color: 'var(--pink)' }}>That Matter</em>
            </h2>
            <div className="divider" />
            <p style={{ color: '#888', lineHeight: 1.8, marginBottom: '1.2rem', fontWeight: 300 }}>
              Hult Prize Hansraj is one of the leading societies of Hansraj College, University of Delhi, anchoring the idea of social 
              entrepreneurship. Affiliated with the Hult Prize Foundation, we conduct high impact outreach programs, workshops, and events that provide a robust platform for the youth to gain invaluable
              experience in the realm of social entrepreneurship.
            </p>
            <p style={{ color: '#888', lineHeight: 1.8, fontWeight: 300, marginBottom: '2rem' }}>
              The society is powered by a diverse team of students from all streams of study, all of whom have made it through a 
              rigorous selection process, guaranteeing that only the best with a commitment to innovate lead our initiatives
            </p>
            <Link href="/about" className="btn-outline">Our Story →</Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            {[
              { icon: '💡', title: 'Ideation', desc: 'Sharpen your idea with expert workshops' },
              { icon: '🤝', title: 'Networking', desc: 'Connect with founders & mentors' },
              { icon: '🚀', title: 'Launchpad', desc: 'Pitch to investors, get funded' },
              { icon: '🌍', title: 'Impact', desc: 'Measure and amplify your change' },
            ].map(p => (
              <div key={p.title} className="card" style={{ padding: '1.5rem' }}>
                <div style={{ fontSize: '1.6rem', marginBottom: '0.6rem' }}>{p.icon}</div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.3rem' }}>{p.title}</h4>
                <p style={{ fontSize: '0.78rem', color: '#888', lineHeight: 1.6 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EVENTS PREVIEW */}
      <section style={{ background: 'var(--deep)', padding: '7rem 3rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <p className="section-tag">Upcoming</p>
              <h2 className="section-title" style={{ fontSize: 'clamp(2rem,4vw,3rem)', marginTop: '0.8rem' }}>
                Events &amp; <em style={{ color: 'var(--pink)' }}>Workshops</em>
              </h2>
              <div className="divider" />
            </div>
            <Link href="/events" className="btn-outline">All Events →</Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {(events.length > 0 ? events : PLACEHOLDER_EVENTS).map((ev, i) => (
              <EventCard key={ev._id || i} event={ev} />
            ))}
          </div>
        </div>
      </section>

      {/* NEW TEAM PHOTO SECTION */}
      <section style={{ padding: '7rem 3rem', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>
          {/* TEAM IMAGE */}
          <div>
            <img 
              src="/images/team.jpg" 
              alt="Our Team"
              style={{
                width: '100%', 
                height: 500, 
                objectFit: 'cover',
                borderRadius: '8px',
                boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
                filter: 'drop-shadow(0 8px 32px rgba(255,45,120,0.15))'
              }}
            />
          </div>
          {/* TEAM TEXT */}
          <div style={{ order: 2 }}>
            <p className="section-tag">Our Team</p>
            <h2 className="section-title" style={{ fontSize: 'clamp(2.2rem,4.5vw,3.5rem)', marginTop: '0.8rem' }}>
              Meet the <em style={{ color: 'var(--pink)' }}>Change Makers</em>
            </h2>
            <div className="divider" />
            <p style={{ color: '#888', lineHeight: 1.8, marginBottom: '1.5rem', fontWeight: 300, fontSize: '1.05rem' }}>
              Passionate students driving social innovation. From ideation workshops to global competitions,
              we're building ventures that create real impact.
            </p>
            <Link href="/team" className="btn-primary">View Full Team →</Link>
          </div>
        </div>
      </section>

      {/* JOIN BANNER */}
      <section style={{
        background: 'var(--pink)', padding: '6rem 3rem',
        textAlign: 'center', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 30px, rgba(255,255,255,0.04) 30px, rgba(255,255,255,0.04) 60px)',
        }} />
        <div style={{ position: 'relative' }}>
          <h2 className="section-title" style={{ fontSize: 'clamp(2rem,5vw,4rem)', color: '#fff' }}>
            Ready to Make an Impact?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', margin: '1rem auto 2.5rem', maxWidth: 500, lineHeight: 1.7 }}>
            Applications are open. Join 200+ students building ventures that change the world.
          </p>
          <Link href="/contact" style={{
            display: 'inline-block', background: '#fff', color: 'var(--pink)',
            padding: '1rem 3rem', borderRadius: '3px', fontWeight: 700,
            fontSize: '0.9rem', letterSpacing: '0.08em', textTransform: 'uppercase',
            textDecoration: 'none', transition: 'box-shadow 0.2s',
          }}>Apply Now →</Link>
        </div>
      </section>
    </>
  )
}

function EventCard({ event }) {
  const icons = ['🏆', '🎤', '📚', '🌱', '🎯']
  const colors = ['#1a0a0f', '#0a1a1a', '#1a1a0a', '#0a0a1a', '#1a0a1a']
  const i = Math.floor(Math.random() * icons.length)
  return (
    <div className="card" style={{ overflow: 'hidden' }}>
      <div style={{
        height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '3rem', background: `linear-gradient(135deg, ${colors[i]}, #161616)`,
        position: 'relative',
      }}>
        {event.emoji || icons[i]}
        <span style={{
          position: 'absolute', top: '0.8rem', right: '0.8rem',
          background: 'var(--pink)', color: '#fff', fontSize: '0.65rem',
          letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0.25rem 0.6rem', borderRadius: '2px',
        }}>{event.type || 'Event'}</span>
      </div>
      <div style={{ padding: '1.4rem' }}>
        <p style={{ fontSize: '0.72rem', color: 'var(--pink)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600, marginBottom: '0.5rem' }}>
          {event.date ? format(new Date(event.date), 'MMMM d, yyyy') : 'Coming Soon'}
        </p>
        <h3 style={{ fontFamily: 'var(--font-playfair,serif)', fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>{event.title}</h3>
        <p style={{ fontSize: '0.85rem', color: '#888', lineHeight: 1.6 }}>{event.description}</p>
      </div>
      <div style={{ padding: '1rem 1.4rem', borderTop: '1px solid #1e1e1e', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '0.78rem', color: '#888' }}>📍 {event.location || 'TBA'}</span>
        <Link href="/events" style={{ fontSize: '0.78rem', color: 'var(--pink)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', textDecoration: 'none' }}>Details →</Link>
      </div>
    </div>
  )
}

const PLACEHOLDER_EVENTS = [
  { title: 'Impact Hackathon 2025', type: 'Hackathon', date: new Date('2025-04-05'), location: 'Innovation Hub', description: '48 hours to build solutions for real social challenges. Teams compete for seed funding.', emoji: '🏆' },
  { title: 'Founder Fireside Talk', type: 'Talk', date: new Date('2025-03-28'), location: 'Auditorium B', description: 'Intimate conversations with founders who have scaled impact-driven startups globally.', emoji: '🎤' },
  { title: 'Business Model Canvas Lab', type: 'Workshop', date: new Date('2025-04-12'), location: 'Room 204', description: 'Hands-on workshop for building and validating your startups business model from scratch.', emoji: '📚' },
]

