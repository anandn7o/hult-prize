import Link from 'next/link'
import { connectDB } from '@/lib/db'
import Blog from '@/models/Blog'
import { format } from 'date-fns'

export const metadata = { title: 'Blog | Hult Prize' }
export const revalidate = 60

const PLACEHOLDER_BLOGS = [
  { _id: '1', slug: '#', title: 'How Our Team Made it to the Regional Finals', excerpt: 'The journey of 4 students who turned a classroom idea into a globally recognized social venture.', author: 'Priya Sharma', createdAt: '2025-02-10', tags: ['Impact', 'Journey'] },
  { _id: '2', slug: '#', title: '5 Lessons from the Hult Prize Accelerator', excerpt: 'What we learned from the world-class mentors and the incredible teams we met in Boston.', author: 'Arjun Mehta', createdAt: '2025-01-22', tags: ['Learnings', 'Startup'] },
  { _id: '3', slug: '#', title: 'Design Thinking: The Core of Social Innovation', excerpt: 'Why empathy-led design is the single most important skill for a social entrepreneur to develop.', author: 'Rhea Kapoor', createdAt: '2024-12-05', tags: ['Design', 'Innovation'] },
]

async function getBlogs() {
  try {
    await connectDB()
    const blogs = await Blog.find({ published: true }).sort({ createdAt: -1 }).lean()
    return JSON.parse(JSON.stringify(blogs))
  } catch { return [] }
}

export default async function BlogPage() {
  const blogs = await getBlogs()
  const posts = blogs.length > 0 ? blogs : PLACEHOLDER_BLOGS

  return (
    <>
      <section style={{ padding: '10rem 3rem 5rem', background: 'var(--deep)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,45,120,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,45,120,0.05) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div style={{ position: 'relative' }}>
          <p className="section-tag">Stories &amp; Insights</p>
          <h1 className="section-title" style={{ fontSize: 'clamp(2.5rem,6vw,5rem)', marginTop: '1rem' }}>
            Our <em style={{ color: 'var(--pink)' }}>Blog</em>
          </h1>
          <div className="divider" style={{ margin: '1.5rem auto' }} />
          <p style={{ color: '#888', maxWidth: 480, margin: '0 auto', lineHeight: 1.8, fontWeight: 300 }}>
            Stories, learnings, and insights from our journey in social entrepreneurship.
          </p>
        </div>
      </section>

      <section style={{ padding: '6rem 3rem', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
          {posts.map((post, i) => {
            const colors = ['#1a0a0f', '#0a1a1a', '#1a1a0a', '#0a0a1a']
            return (
              <Link key={post._id} href={`/blog/${post.slug}`} style={{ textDecoration: 'none' }}>
                <div className="card" style={{ overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ height: 180, background: `linear-gradient(135deg, ${colors[i % colors.length]}, #161616)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>
                    📝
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
    </>
  )
}
