import { connectDB } from '@/lib/db'
import Magazine from '@/models/Magazine'
import { notFound } from 'next/navigation'

export const revalidate = 60

async function getMagazine(idOrSlug) {
  await connectDB()
  const magazine = await Magazine.findOne({
    $or: [{ _id: idOrSlug }, { slug: idOrSlug }]
  }).lean()
  return magazine
}

export default async function MagazineIssue({ params }) {
  const magazine = await getMagazine(params.id)
  if (!magazine) notFound()

  return (
    <>
      <section style={{ 
        minHeight: '100vh', 
        padding: '12rem 3rem 6rem',
        background: 'linear-gradient(135deg, #0a0a0a 0%, var(--deep) 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `radial-gradient(circle at 20% 80%, rgba(255,45,120,0.1) 0%, transparent 50%), 
                            radial-gradient(circle at 80% 20%, rgba(255,45,120,0.08) 0%, transparent 50%)`,
        }} />
        
        <div style={{ position: 'relative', maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontSize: '0.85rem', marginBottom: '1rem', color: '#888' }}>
            Hult Prize Magazine
          </p>
          <h1 style={{ 
            fontSize: 'clamp(3.5rem, 9vw, 7rem)', 
            marginBottom: '1.5rem',
            fontFamily: 'var(--font-playfair,serif)',
            fontWeight: 900
          }}>
            {magazine.title}
          </h1>
          {magazine.coverPhoto && (
            <div style={{
              height: 300,
              backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url(${magazine.coverPhoto})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              borderRadius: '12px',
              margin: '2rem auto',
              maxWidth: '500px'
            }} />
          )}
          <p style={{ 
            color: '#ccc', 
            lineHeight: 1.8, 
            fontSize: '1.15rem', 
            maxWidth: '600px',
            margin: '0 auto 3rem'
          }}>
            {magazine.desc}
          </p>
          <p style={{ fontSize: '0.85rem', color: '#666', marginBottom: '2rem' }}>
            Published: {magazine.date}
          </p>
          
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            gap: '1.5rem',
            maxWidth: '400px',
            margin: '0 auto'
          }}>
            {magazine.pdfFile ? (
              <>
                <a 
                  href={magazine.pdfFile.startsWith('data:') ? magazine.pdfFile : magazine.pdfFile} 
                  target="_blank" 
                  download 
                  style={{ 
                    display: 'inline-block',
                    background: 'var(--pink)',
                    color: 'white',
                    padding: '1.2rem 2.5rem',
                    textDecoration: 'none',
                    borderRadius: '8px',
                    fontWeight: 600,
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    width: '100%',
                    textAlign: 'center',
                    boxShadow: '0 4px 20px rgba(255,45,120,0.4)'
                  }}
                >
                  📥 Download PDF
                </a>
                <a 
                  href={magazine.pdfFile.startsWith('data:') ? magazine.pdfFile : magazine.pdfFile} 
                  target="_blank" 
                  style={{ 
                    display: 'inline-block',
                    border: '2px solid var(--pink)',
                    color: 'var(--pink)',
                    padding: '1rem 2rem',
                    textDecoration: 'none',
                    borderRadius: '8px',
                    fontWeight: 500,
                    width: '100%',
                    textAlign: 'center'
                  }}
                >
                  👁️ View Online
                </a>
              </>
            ) : (
              <div style={{
                background: 'rgba(255,45,120,0.1)',
                border: '1px solid rgba(255,45,120,0.3)',
                color: 'var(--pink)',
                padding: '1.5rem',
                borderRadius: '8px',
                textAlign: 'center',
                fontSize: '0.95rem'
              }}>
                📄 PDF coming soon — stay tuned!
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

