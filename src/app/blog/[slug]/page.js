import { connectDB } from '@/lib/db'
import Blog from '@/models/Blog'
import { format } from 'date-fns'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export const revalidate = 60

export async function generateMetadata({ params }) {
  try {
    await connectDB()
    const post = await Blog.findOne({ slug: params.slug, published: true }).lean()
    if (!post) return { title: 'Post Not Found | Hult Prize' }
    return { title: `${post.title} | Hult Prize Blog` }
  } catch {
    return { title: 'Blog | Hult Prize' }
  }
}

const PLACEHOLDER_POST = {
  title: 'How Our Team Made it to the Regional Finals',
  author: 'Priya Sharma',
  createdAt: new Date('2025-02-10'),
  tags: ['Impact', 'Journey'],
  content: `
    <p>It started with a simple question in our campus canteen: <em>"What if we could solve urban food waste using a mobile marketplace?"</em></p>
    <p>None of us had built a startup before. We were just four students who cared deeply about sustainability and thought we had a shot at the Hult Prize on-campus round. What followed was four months of late nights, failed pitches, brilliant mentors, and ultimately — a trip to the Regional Summit in Dubai.</p>
    <h2>The Idea</h2>
    <p>Our venture, FoodBridge, connects restaurants and grocery stores with surplus food to local NGOs and food banks through a real-time mobile platform. The unit economics were tight but viable, and the social impact was measurable from day one.</p>
    <h2>The Pitch Process</h2>
    <p>We went through seven rounds of internal feedback before our on-campus pitch. Every iteration sharpened our value proposition and deepened our understanding of the problem. The judges pushed us hard on scalability and revenue model — questions we initially struggled to answer clearly.</p>
    <h2>Lessons Learned</h2>
    <ul>
      <li>Talk to your users before you build anything</li>
      <li>A clear problem statement is worth more than a polished deck</li>
      <li>Mentorship is everything — find people who challenge you</li>
      <li>Resilience matters more than any single idea</li>
    </ul>
    <p>We did not win the global prize. But we launched FoodBridge in our city, partnered with 12 restaurants, and diverted over 800kg of food waste in our first three months. That felt like winning.</p>
    <p>If you have an idea and you are on the fence about applying — just do it. The journey itself will change you.</p>
  `,
}

export default async function BlogPostPage({ params }) {
  let post = null
  try {
    await connectDB()
    post = await Blog.findOne({ slug: params.slug, published: true }).lean()
    if (post) post = JSON.parse(JSON.stringify(post))
  } catch (error) { 
    console.error('Blog post fetch failed:', error);
    /* use placeholder */ 
  }

  const data = post || (params.slug === 'placeholder' ? PLACEHOLDER_POST : null)
  if (!data && post === null) {
    // Show placeholder if DB unavailable
  }
  const display = data || PLACEHOLDER_POST

  return (
    <>
      {/* Hero */}
      <section style={{ padding: '10rem 3rem 4rem', background: 'var(--deep)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,45,120,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,45,120,0.05) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div style={{ maxWidth: 760, margin: '0 auto', position: 'relative' }}>
          <Link href="/blog" style={{ color: 'var(--pink)', fontSize: '0.8rem', textDecoration: 'none', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600, display: 'inline-block', marginBottom: '2rem' }}>
            ← Back to Blog
          </Link>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.2rem' }}>
            {(display.tags || []).map(tag => (
              <span key={tag} style={{ fontSize: '0.65rem', background: 'rgba(255,45,120,0.12)', color: 'var(--pink)', padding: '0.25rem 0.7rem', borderRadius: '2px', fontWeight: 600, letterSpacing: '0.07em', textTransform: 'uppercase' }}>{tag}</span>
            ))}
          </div>
          <h1 style={{ fontFamily: 'var(--font-playfair,serif)', fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 900, lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: '1.5rem' }}>
            {display.title}
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', color: '#888', fontSize: '0.85rem' }}>
            <span>By <strong style={{ color: '#ccc' }}>{display.author || 'Hult Prize Team'}</strong></span>
            <span style={{ color: '#333' }}>·</span>
            <span>{display.createdAt ? format(new Date(display.createdAt), 'MMMM d, yyyy') : ''}</span>
          </div>
        </div>
      </section>

      {/* Cover image */}
      {display.coverPhoto ? (
        <div style={{ 
          height: 320,
          backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.3)), url(${display.coverPhoto})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }} />
      ) : (
        <div style={{ height: 320, background: 'linear-gradient(135deg, #1a0a0f, #161616, #0a1a1a)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '5rem' }}>
          📝
        </div>
      )}

      {/* Content */}
      <section style={{ padding: '5rem 3rem', maxWidth: 760, margin: '0 auto' }}>
        <div
          style={{ color: '#aaa', lineHeight: 1.9, fontSize: '1.05rem', fontWeight: 300 }}
          dangerouslySetInnerHTML={{ __html: display.content || '<p>Content coming soon.</p>' }}
        />

        {/* Bottom nav */}
        <div style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid #1e1e1e', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <Link href="/blog" className="btn-outline">← All Posts</Link>
          <Link href="/contact" className="btn-primary">Join the Society →</Link>
        </div>
      </section>

      {/* Blog post styles */}
      <style>{`
        article h2, div h2 { font-family: var(--font-playfair,serif); font-size: 1.6rem; font-weight: 700; color: #f5f0f2; margin: 2.5rem 0 1rem; }
        article p, div p { margin-bottom: 1.2rem; }
        article ul, div ul { padding-left: 1.5rem; margin-bottom: 1.2rem; }
        article li, div li { margin-bottom: 0.5rem; color: #aaa; }
        article em, div em { color: var(--pink); font-style: italic; }
        article strong, div strong { color: #fff; font-weight: 600; }
      `}</style>
    </>
  )
}
