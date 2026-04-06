import { connectDB } from '@/lib/db'
import Team from '@/models/Team'
import CoreTeam from '@/models/CoreTeam'

export const metadata = { title: 'Team | Hult Prize' }
export const revalidate = 60

// Fallback Core Members (if DB empty)
const FALLBACK_CORE = [
  { _id: 'core1', name: 'Priya Sharma', role: 'President', bio: 'MBA candidate passionate about sustainable development and social impact investing. Led team to regional finals.', emoji: '👩‍💼', linkedin: '#', twitter: '#' },
  { _id: 'core2', name: 'Arjun Mehta', role: 'Vice President', bio: 'Computer Science student building tech solutions for underserved communities. Full-stack developer.', emoji: '👨‍💻', linkedin: '#', twitter: '#' },
  { _id: 'core3', name: 'Zara Khan', role: 'Events Head', bio: 'Marketing major creating memorable experiences and community building. Organized 20+ events.', emoji: '👩‍🎨', linkedin: '#', twitter: '#' },
  { _id: 'core4', name: 'Rohan Das', role: 'Outreach Lead', bio: 'Economics student focused on microfinance and grassroots entrepreneurship models.', emoji: '👨‍🔬', linkedin: '#', twitter: '#' },
]

// Dynamic members from admin/DB
async function getCoreTeam() {
  try {
    await connectDB()
    const core = await CoreTeam.find({}).sort({ order: -1 }).lean()
    return JSON.parse(JSON.stringify(core))
  } catch (error) { 
    console.error('getCoreTeam failed:', error);
    return []; 
  }
}

async function getWings() {
  try {
    await connectDB()
    const members = await Team.find({ wing: { $ne: 'core' } }).sort({ wing: 1, order: 1 }).lean()
    const grouped = {}
    members.forEach(m => {
      const w = m.wing || 'general'
      if (!grouped[w]) grouped[w] = []
      grouped[w].push(m)
    })
    return grouped
  } catch (error) { 
    console.error('getWings failed:', error); 
    return {}; 
  }
}

async function getTeam() {
  try {
    await connectDB()
    const team = await Team.find({}).sort({ order: 1 }).lean()
    return JSON.parse(JSON.stringify(team))
  } catch (error) { 
    console.error('getTeam failed:', error);
    return []; 
  }
}

export default async function TeamPage() {
  const coreMembers = await getCoreTeam()
  const useCore = coreMembers.length > 0 ? coreMembers : FALLBACK_CORE
  const wings = await getWings()

  return (
    <>
      <section style={{ padding: '10rem 3rem 5rem', background: 'var(--deep)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,45,120,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,45,120,0.05) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div style={{ position: 'relative' }}>
          <p className="section-tag">The People</p>
          <h1 className="section-title" style={{ fontSize: 'clamp(2.5rem,6vw,5rem)', marginTop: '1rem' }}>
            Meet the <em style={{ color: 'var(--pink)' }}>Team</em>
          </h1>
          <div className="divider" style={{ margin: '1.5rem auto' }} />
          <p style={{ color: '#888', maxWidth: 500, margin: '0 auto', lineHeight: 1.8, fontWeight: 300 }}>
            Our core leadership team plus dynamic members added via admin panel. Passionate students building social impact.
          </p>
        </div>
      </section>

      {/* CORE MEMBERS SECTION */}
      <section style={{ padding: '6rem 3rem 4rem', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p className="section-tag" style={{ fontSize: '0.8rem' }}>Core Leadership</p>
          <h2 className="section-title" style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)', marginTop: '0.5rem' }}>
            Core <em style={{ color: 'var(--pink)' }}>Team</em>
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
          {useCore.map((m, i) => (
            <TeamCard key={m._id} member={m} gradientIndex={i} isCore={true} />
          ))}
        </div>
      </section>

      {/* WINGS SECTIONS */}
      {Object.keys(wings).length > 0 && (
        Object.entries(wings).map(([wingKey, wingMembers]) => {
          const wingConfig = {
            technical: { icon: '💻', title: 'Technical Wing' },
            marketing: { icon: '📈', title: 'Marketing Wing' },
            sponsorship: { icon: '💰', title: 'Sponsorship Wing' },
            events: { icon: '🎉', title: 'Events Wing' },
            outreach: { icon: '🌍', title: 'Outreach Wing' },
            general: { icon: '👥', title: 'General Team' }
          }[wingKey] || { icon: '👥', title: wingKey.charAt(0).toUpperCase() + wingKey.slice(1) + ' Wing' }
          
          return (
            <section key={wingKey} style={{ padding: '4rem 3rem 6rem', maxWidth: '1200px', margin: '0 auto' }}>
              <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <p className="section-tag" style={{ fontSize: '0.8rem' }}>{wingConfig.icon} {wingConfig.title}</p>
                <h2 className="section-title" style={{ fontSize: 'clamp(1.6rem,3.5vw,2.5rem)', marginTop: '0.5rem' }}>
                  {wingConfig.title} <em style={{ color: 'var(--pink)' }}>Members</em>
                </h2>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' }}>
                {wingMembers.map((m, i) => (
                  <TeamCard key={m._id} member={m} gradientIndex={i} isCore={false} />
                ))}
              </div>
            </section>
          )
        })
      )}

      {/* Join the team */}
      <section style={{ background: 'var(--deep)', padding: '5rem 3rem', textAlign: 'center' }}>
        <h2 className="section-title" style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)' }}>
          Want to Join the <em style={{ color: 'var(--pink)' }}>Core Team?</em>
        </h2>
        <p style={{ color: '#888', margin: '1rem auto 2rem', maxWidth: 450, lineHeight: 1.7 }}>
          We're always looking for passionate, driven individuals. Reach out and let's talk.
        </p>
        <a href="/contact" className="btn-primary">Get in Touch →</a>
      </section>
    </>
  )
}

function TeamCard({ member, gradientIndex, isCore }) {
  const gradients = ['#1e0010,#2d0020', '#0d0018,#1a0028', '#001018,#001a28', '#0a0a1a,#1a1a2d', '#1a0a1a,#1a0025']
  const g = gradients[gradientIndex % gradients.length]
  const coreBadge = isCore ? <span style={{ position: 'absolute', top: 12, right: 12, background: 'var(--pink)', color: '#fff', fontSize: '0.6rem', padding: '0.2rem 0.5rem', borderRadius: '10px', fontWeight: 700, letterSpacing: '0.05em' }}>CORE</span> : null

  return (
    <div className="card" style={{ overflow: 'hidden', textAlign: 'center', position: 'relative' }}>
      <div style={{ 
        height: 180, 
        display: 'flex', alignItems: 'center', justifyContent: 'center', 
        fontSize: '4rem', background: `linear-gradient(160deg, ${g})`,
        position: 'relative'
      }}>
        {coreBadge}
        {member.image ? (
          <img src={member.image} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          member.emoji || '👤'
        )}
      </div>
      <div style={{ padding: '1.5rem 1.2rem' }}>
        <h3 style={{ fontFamily: 'var(--font-playfair,serif)', fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.3rem' }}>{member.name}</h3>
        <p style={{ fontSize: '0.75rem', color: 'var(--pink)', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 600, marginBottom: '0.8rem' }}>{member.role}</p>
        {member.bio && <p style={{ fontSize: '0.84rem', color: '#888', lineHeight: 1.6, marginBottom: '1rem' }}>{member.bio}</p>}
        <div style={{ display: 'flex', gap: '0.6rem', justifyContent: 'center' }}>
          {member.linkedin && <a href={member.linkedin} style={socialStyle} target="_blank" rel="noopener">in</a>}
          {member.twitter && <a href={member.twitter} style={socialStyle} target="_blank" rel="noopener">𝕏</a>}
          {member.email && <a href={`mailto:${member.email}`} style={socialStyle}>✉</a>}
        </div>
      </div>
    </div>
  )
}

const socialStyle = {
  width: 32, height: 32, borderRadius: '50%', background: '#222',
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
  fontSize: '0.85rem', color: '#888', textDecoration: 'none',
  transition: 'all 0.25s ease', fontWeight: 700,
}

const hoverSocialStyle = {
  background: 'var(--pink)',
  color: '#fff',
  transform: 'scale(1.1)'
}
