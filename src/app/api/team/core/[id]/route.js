import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic';
import { connectDB } from '@/lib/db'
import CoreTeam from '@/models/CoreTeam'
import { requireAdmin } from '@/lib/auth'

export async function PUT(request, { params }) {
  const session = await requireAdmin()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  
  try {
    const body = await request.json()
    await connectDB()
    const member = await CoreTeam.findByIdAndUpdate(params.id, body, { 
      new: true,
      runValidators: true 
    })
    if (!member) {
      return NextResponse.json({ error: 'Core member not found' }, { status: 404 })
    }
    return NextResponse.json(member)
  } catch (error) {
    // Error handled by server logs
    return NextResponse.json({ error: 'Failed to update core member' }, { status: 500 })
  }
}
