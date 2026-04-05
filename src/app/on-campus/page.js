import { connectDB } from '@/lib/db'

export const metadata = { title: 'On-Campus | Hult Prize' }

export default function OnCampusPage() {
  return (
    <>
      {/* Hero */}
      <section style={{ 
        minHeight: '100vh', 
        background: 'linear-gradient(135deg, rgba(0,0,0,0.7), rgba(40,0,60,0.6)), url(/images/reference.png)', 
        backgroundSize: 'cover', backgroundPosition: 'center',
        display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', color: '#fff',
        padding: '0 3rem'
      }}>
        <div>
          <p className="section-tag" style={{ fontSize: '1rem', marginBottom: '1rem' }}>🏆 The Ultimate Campus Challenge</p>
          <h1 className="section-title" style={{ fontSize: 'clamp(3rem,8vw,6rem)', lineHeight: 1.1, marginBottom: '1.5rem' }}>
            On<span style={{ color: 'var(--pink)' }}>-</span><br/>Campus Round
          </h1>
          <p style={{ fontSize: '1.2rem', maxWidth: 600, margin: '0 auto 2.5rem', opacity: 0.95 }}>
            Your gateway to the $1M Hult Prize. Pitch your social venture, win regionals, launch global impact.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#register" className="btn-primary" style={{ padding: '1.2rem 2.5rem', fontSize: '1rem' }}>Register Team</a>
            <a href="#dates" className="btn-outline" style={{ padding: '1.2rem 2.5rem', fontSize: '1rem', borderColor: 'rgba(255,255,255,0.3)' }}>Key Dates</a>
          </div>
        </div>
      </section>

      {/* What is On-Campus */}
      <section style={{ padding: '8rem 3rem', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h2 className="section-title">What is the <em style={{ color: 'var(--pink)' }}>On-Campus Round?</em></h2>
          <p style={{ color: '#888', fontSize: '1.1rem', maxWidth: 700, margin: '1.5rem auto 0', lineHeight: 1.7 }}>
            First stage of Hult Prize. Teams of 3-4 students pitch UN SDG solutions. Winners advance to Regional Summit.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <div className="card" style={{ padding: '2.5rem', textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎯</div>
            <h3 style={{ marginBottom: '1rem' }}>Solve Real Problems</h3>
            <p>Build ventures tackling poverty, climate, health. For profit + impact.</p>
          </div>
          <div className="card" style={{ padding: '2.5rem', textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💰</div>
            <h3 style={{ marginBottom: '1rem' }}>$1M Prize Pool</h3>
            <p>Top campus team → regionals → accelerator → $1M seed funding.</p>
          </div>
          <div className="card" style={{ padding: '2.5rem', textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📅</div>
            <h3 style={{ marginBottom: '1rem' }}>Next Round</h3>
            <p>Registration opens soon. 8-week program + live pitch day.</p>
          </div>
        </div>
      </section>

      {/* Key Dates */}
      <section id="dates" style={{ padding: '6rem 3rem', background: 'var(--deep)' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
          <h2 className="section-title" style={{ color: '#fff' }}>Key <em style={{ color: 'var(--pink)' }}>Dates</em></h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
            <div style={{ background: '#111', padding: '2rem', borderRadius: '12px', border: '1px solid #222' }}>
              <h3 style={{ color: 'var(--pink)', marginBottom: '0.5rem' }}>Registration</h3>
              <p style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff' }}>Jan 15 - Feb 28</p>
            </div>
            <div style={{ background: '#111', padding: '2rem', borderRadius: '12px', border: '1px solid #222' }}>
              <h3 style={{ color: 'var(--pink)', marginBottom: '0.5rem' }}>Workshops</h3>
              <p style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff' }}>Mar 1-15</p>
            </div>
            <div style={{ background: '#111', padding: '2rem', borderRadius: '12px', border: '1px solid #222' }}>
              <h3 style={{ color: 'var(--pink)', marginBottom: '0.5rem' }}>Pitch Day</h3>
              <p style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff' }}>Mar 22</p>
            </div>
          </div>
        </div>
      </section>

      {/* Register */}
      <section id="register" style={{ padding: '8rem 3rem', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <h2 className="section-title">Ready to <em style={{ color: 'var(--pink)' }}>Compete?</em></h2>
        <p style={{ fontSize: '1.1rem', color: '#888', margin: '1.5rem auto 3rem', maxWidth: 600, lineHeight: 1.7 }}>
          Form team of 3-4. Register before Feb 28. Join workshops. Pitch for regionals glory.
        </p>
<a href="/on-campus/register" className="btn-primary" style={{ padding: '1.5rem 3rem', fontSize: '1.1rem' }}>Register Your Team →</a>
      </section>
    </>
  )
}

