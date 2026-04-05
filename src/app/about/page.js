export const metadata = { title: 'About | Hult Prize' }

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section style={{ paddingTop: '10rem', paddingBottom: '5rem', padding: '10rem 3rem 5rem', background: 'var(--deep)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,45,120,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,45,120,0.05) 1px, transparent 1px)', backgroundSize: '60px 60px', opacity: 0.5 }} />
        <div style={{ maxWidth: '900px', margin: '0 auto', position: 'relative', textAlign: 'center' }}>
          <p className="section-tag">Our Story</p>
          <h1 className="section-title" style={{ fontSize: 'clamp(2.5rem,6vw,5rem)', marginTop: '1rem' }}>
            About <em style={{ color: 'var(--pink)' }}>Hult Prize</em>
          </h1>
          <div className="divider" style={{ margin: '1.5rem auto' }} />
          <p style={{ color: '#888', fontSize: '1.1rem', lineHeight: 1.8, fontWeight: 300, maxWidth: 650, margin: '0 auto' }}>
            Hult Prize Hansraj is one of the leading societies of Hansraj College, University of Delhi, anchoring the idea of social entrepreneurship.<br/>
            Affiliated with the Hult Prize Foundation, we conduct high impact outreach programs, workshops, and events that provide a robust platform for the youth to gain invaluable experience in the realm of social entrepreneurship.<br/>
            <i>The society is powered by a diverse team of students from all streams of study, all of whom have made it through a rigorous selection process, guaranteeing that only the best with a commitment to innovate lead our initiatives</i>
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section style={{ padding: '7rem 3rem', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginBottom: '5rem' }}>
          {[
            { icon: '🎯', title: 'Our Mission', text: 'To cultivate the next generation of social entrepreneurs who use business as a tool to address the world\'s most pressing challenges — from climate change to inequality and hunger.' },
            { icon: '🔭', title: 'Our Vision', text: 'A world where every student has the opportunity, tools, and support to build a venture that makes a meaningful difference in the lives of others.' },
            { icon: '💎', title: 'Our Values', text: 'Impact over profit. Collaboration over competition. Empathy before strategy. We believe that the best businesses are built on a foundation of genuine care for people and the planet.' },
          ].map(c => (
            <div key={c.title} className="card" style={{ padding: '2.5rem', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'var(--pink)' }} />
              <div style={{ fontSize: '2.5rem', marginBottom: '1.2rem' }}>{c.icon}</div>
              <h3 style={{ fontFamily: 'var(--font-playfair,serif)', fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.8rem' }}>{c.title}</h3>
              <p style={{ color: '#888', lineHeight: 1.8, fontWeight: 300, fontSize: '0.95rem' }}>{c.text}</p>
            </div>
          ))}
        </div>

        {/* What is Hult Prize */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '5rem', alignItems: 'center', marginBottom: '5rem' }}>
          <div>
            <p className="section-tag">The Competition</p>
            <h2 className="section-title" style={{ fontSize: 'clamp(2rem,4vw,3rem)', marginTop: '0.8rem' }}>
              What is the <em style={{ color: 'var(--pink)' }}>Hult Prize?</em>
            </h2>
            <div className="divider" />
            <p style={{ color: '#888', lineHeight: 1.8, fontWeight: 300, marginBottom: '1.2rem' }}>
              The Hult Prize is the world's largest student competition for social good, often called the
              "Nobel Prize for students." Each year, a global challenge is announced and student teams
              from universities around the world compete to solve it.
            </p>
            <p style={{ color: '#888', lineHeight: 1.8, fontWeight: 300, marginBottom: '1.2rem' }}>
              The winning team receives <strong style={{ color: '#fff' }}>$1 million USD</strong> in seed funding to launch their
              social venture. Our college chapter runs the on-campus round, giving you the
              chance to represent your university on the global stage.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[
              ['1', 'On-Campus Round', 'Teams pitch locally and winners advance to regionals'],
              ['2', 'Regional Summit', 'Top teams from each region compete globally'],
              ['3', 'Global Accelerator', 'Finalists refine ventures with world-class mentors'],
              ['4', '$1M Grand Prize', 'One team wins seed funding to launch their venture'],
            ].map(([num, title, desc]) => (
              <div key={num} style={{ display: 'flex', gap: '1.2rem', alignItems: 'flex-start' }}>
                <div style={{
                  width: 40, height: 40, borderRadius: '50%', background: 'var(--pink-dim)',
                  border: '1px solid var(--pink)', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontWeight: 700, color: 'var(--pink)', flexShrink: 0, fontSize: '0.88rem',
                }}>{num}</div>
                <div>
                  <h4 style={{ fontWeight: 600, marginBottom: '0.2rem' }}>{title}</h4>
                  <p style={{ color: '#888', fontSize: '0.85rem', lineHeight: 1.6 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div style={{ background: 'var(--deep)', borderRadius: '6px', padding: '3rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '2rem', textAlign: 'center' }}>
          {[['2000+', 'Universities'], ['1M+', 'Students'], ['120+', 'Countries'], ['$1M', 'Prize Money'], ['5+', 'Yrs Chapter']].map(([num, label]) => (
            <div key={label}>
              <div style={{ fontFamily: 'var(--font-playfair,serif)', fontSize: '2.4rem', fontWeight: 900, color: 'var(--pink)' }}>{num}</div>
              <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#888', marginTop: '0.3rem' }}>{label}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
