import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic';
import { connectDB } from '@/lib/db'
import CoreTeam from '@/models/CoreTeam'
import { requireAdmin } from '@/lib/auth'

export async function GET() {
  try {
    await connectDB()
const core = await CoreTeam.find({}).sort({ order: -1 }).lean()
    return NextResponse.json(core)
  } catch (error) {
    // Error handled by server logs
    return NextResponse.json([], { status: 500 })
  }
}

export async function POST(req) {
  try {
    const session = await requireAdmin()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    
    const data = await req.json()
    
    await connectDB()
    const coreMember = new CoreTeam({
      name: data.name,
      role: data.role,
      bio: data.bio || '',
      image: data.image || null,
      linkedin: data.linkedin || '',
      twitter: data.twitter || '',
      email: data.email || '',
      order: data.order || 0,
    })
    
    await coreMember.save()
    return NextResponse.json({ success: true, coreMember }, { status: 201 })
  } catch (error) {
    // Error handled by server logs
    return NextResponse.json({ error: 'Failed to add core member' }, { status: 500 })
  }
}

export async function DELETE(req) {
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')
  
  if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 })
  
  const session = await requireAdmin()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  
  try {
    await connectDB()
    await CoreTeam.findByIdAndDelete(id)
    return NextResponse.json({ success: true })
  } catch (error) {
    // Error handled by server logs
    return NextResponse.json({ error: 'Failed to delete core member' }, { status: 500 })
  }
}


