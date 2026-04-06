import Link from 'next/link'
import { connectDB } from '@/lib/db'
import Blog from '@/models/Blog'
import Magazine from '@/models/Magazine'
import { format } from 'date-fns'

export const metadata = { title: 'Stories | Hult Prize' }
export const revalidate = 60

const PLACEHOLDER_BLOGS = [
  { _id: '1', slug: '#', title: 'How Our Team Made it to the Regional Finals', excerpt: 'The journey of 4 students who turned a classroom idea into a globally recognized social venture.', author: 'Priya Sharma', createdAt: '2025-02-10', tags: ['Impact', 'Journey'] },
  { _id: '2', slug: '#', title: '5 Lessons from the Hult Prize Accelerator', excerpt: 'What we learned from the world-class mentors and the incredible teams we met in Boston.', author: 'Arjun Mehta', createdAt: '2025-01-22', tags: ['Learnings', 'Startup'] },
  { _id: '3', slug: '#', title: 'Design Thinking: The Core of Social Innovation', excerpt: 'Why empathy-led design is the single most important skill for a social entrepreneur to develop.', author: 'Rhea Kapoor', createdAt: '2024-12-05', tags: ['Design', 'Innovation'] },
]

const PLACEHOLDER_MAGAZINES = [
  { _id: '1', slug: 'issue-1-launchpad', title: 'Issue #1 - Launchpad', desc: '8 ventures that made it to nationals', date: 'Spring 2025', pdfFile: '#' },
  { _id: '2', slug: 'issue-2-global-summit', title: 'Issue #2 - Global Summit', desc: 'Lessons from the world finals', date: 'Summer 2025', pdfFile: '#' },
  { _id: '3', slug: 'issue-3-year-review', title: 'Issue #3 - Year in Review', desc: '40 events, 200 members, $50K impact', date: 'Winter 2025', pdfFile: '#' },
]

async function getData() {
  try {
    await connectDB()
    const [blogs, magazines] = await Promise.all([
      Blog.find({ published: true }).sort({ createdAt: -1 }).lean(),
      Magazine.find({}).sort({ date: -1 }).lean()
    ])
    return { 
      blogs: JSON.parse(JSON.stringify(blogs)), 
      magazines: JSON.parse(JSON.stringify(magazines)) || [] 
    }
  } catch (error) { 
    console.error('getData stories failed:', error);
    return { blogs: [], magazines: [] }
  }
}

export default async function StoriesPage() {
  const { blogs, magazines } = await getData()
  const posts = blogs.length > 0 ? blogs : PLACEHOLDER_BLOGS
  const mags = magazines.length > 0 ? magazines : PLACEHOLDER_MAGAZINES

  return (
    <>
      <section style={{ 
        minHeight: '100vh', 
        display: 'flex', flexDirection: 'column', 
        justifyContent: 'center', alignItems: 'center',
        padding: '12rem 3rem 6rem',
        textAlign: 'center',
        background: 'linear-gradient(135deg, var(--deep) 0%, #0a0a0a 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(circle at 30% 20%, rgba(255,45,120,0.08) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(255,45,120,0.06) 0%, transparent 70%)',
        }} />
        <div style={{ position: 'relative', maxWidth: '800px' }}>
          <p className="section-tag" style={{ fontSize: '0.8rem' }}>Vlog & Magazine</p>
          <h1 className="section-title" style={{ 
            fontSize: 'clamp(3rem, 8vw, 6rem)', 
            marginBottom: '1rem' 
          }}>
            Stories
          </h1>
          <p style={{ 
            color: '#888', 
            lineHeight: 1.8, 
            fontSize: '1.2rem', 
            maxWidth: '500px', 
            margin: '0 auto 3rem'
          }}>
            Our digital magazine and vlog featuring stories of impact, innovation, and the changemakers behind Hult Prize ventures.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link href="/stories#magazines" className="btn-primary">Magazine Issues →</Link>
            <Link href="/stories#blogs" className="btn-outline">Latest Posts →</Link>
          </div>
        </div>
      </section>

      <section id="magazines" style={{ padding: '8rem 3rem', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <p className="section-tag">Digital Editions</p>
          <h2 className="section-title" style={{ fontSize: 'clamp(2.2rem,5vw,3.5rem)' }}>
            Magazine Issues
          </h2>
          <div className="divider" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          {mags.map((issue, i) => (
            <Link 
              key={issue._id} 
              href={`/stories/${issue.slug || issue._id}`} 
              className="magazine-card"
              style={{
                textDecoration: 'none', 
                height: '100%', 
                overflow: 'hidden',
                transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                display: 'block'
              }}
            >
              <div style={{ 
                height: 240, 
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                position: 'relative', 
                overflow: 'hidden',
                ...(issue.coverPhoto && { 
                  backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.3)), url(${issue.coverPhoto})` 
                }),
              }}>
                {!issue.coverPhoto && (
                  <>
                    <div style={{
                      position: 'absolute', 
                      inset: 0,
                      backgroundImage: 'url(https://images.unsplash.com/photo-1459843318742-a29f4f35b2cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80)',
                      backgroundSize: 'cover', 
                      backgroundPosition: 'center',
                      opacity: 0.15, 
                      filter: 'blur(1px)'
                    }} />
                    <span style={{ 
                      fontSize: '3rem', 
                      zIndex: 1 
                    }}>📖</span>
                  </>
                )}
              </div>
              <div style={{ padding: '2rem 1.8rem' }}>
                <h3 style={{ fontFamily: 'var(--font-playfair,serif)', fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.8rem', lineHeight: 1.3 }}>{issue.title}</h3>
                <p style={{ color: '#888', lineHeight: 1.6, marginBottom: '1.5rem' }}>{issue.desc}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem' }}>
                  <span style={{ color: '#666' }}>{issue.date}</span>
                  <span style={{ color: 'var(--pink)', fontWeight: 600 }}>Read Issue →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section id="blogs" style={{ padding: '6rem 3rem', maxWidth: '1100px', margin: '0 auto', background: '#0a0a0a' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <p className="section-tag">Vlog Posts</p>
          <h2 className="section-title" style={{ fontSize: 'clamp(2rem,4vw,3rem)' }}>
            Latest Insights
          </h2>
          <div className="divider" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
          {posts.map((post, i) => {
            const colors = ['#1a0a0f', '#0a1a1a', '#1a1a0a', '#0a0a1a']
            return (
              <Link key={post._id} href={`/blog/${post.slug}`} style={{ textDecoration: 'none' }}>
                <div className="card" style={{ overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ height: 180, background: `linear-gradient(135deg, ${colors[i % colors.length]}, #161616)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>
                    📹
                  </div>
                  <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.8rem' }}>
                      {(post.tags || []).map(tag => (
                        <span key={tag} style={{ fontSize: '0.65rem', background: 'var(--pink-dim)', color: 'var(--pink)', padding: '0.2rem 0.6rem', borderRadius: '2px', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>{tag}</span>
                      ))}
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-playfair,serif)', fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.6rem', color: '#f5f0f2' }}>{post.title}</h3>
                    <p style={{ fontSize: '0.85rem', color: '#888', lineHeight: 1.6, flex: 1 }}>{post.excerpt}</p>
                    <div style={{ marginTop: '1.2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.75rem', color: '#666' }}>By {post.author || 'Team HP'}</span>
                      <span style={{ fontSize: '0.75rem', color: '#555' }}>{post.createdAt ? format(new Date(post.createdAt), 'MMM d, yyyy') : ''}</span>
                    </div>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      <style>{`
        .magazine-card {
          position: relative;
          transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          transform: translateY(20px);
          opacity: 0;
          animation: fadeInUp 0.8s forwards;
        }
        .magazine-card:nth-child(1) { animation-delay: 0.1s; }
        .magazine-card:nth-child(2) { animation-delay: 0.2s; }
        .magazine-card:nth-child(3) { animation-delay: 0.3s; }
        @keyframes fadeInUp {
          to { opacity: 1; transform: translateY(0); }
        }
        .magazine-card:hover {
          transform: translateY(-12px) scale(1.02) !important;
          box-shadow: 0 25px 50px -12px rgba(255,45,120,0.25) !important;
        }
        .magazine-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: linear-gradient(135deg, rgba(255,69,192,0.1), transparent);
          opacity: 0;
          transition: opacity 0.4s ease;
          z-index: 2;
          pointer-events: none;
        }
        .magazine-card:hover::before {
          opacity: 1;
        }
      `}</style>
    </>
  )
}

