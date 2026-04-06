import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic';
import { connectDB } from '@/lib/db'
import Team from '@/models/Team'
import { requireAdmin } from '@/lib/auth'

export async function PUT(req, { params }) {
  const session = await requireAdmin()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = await req.json()
  await connectDB()
  const member = await Team.findByIdAndUpdate(params.id, body, { new: true })
  return NextResponse.json(member)
}

export async function DELETE(_, { params }) {
  const session = await requireAdmin()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  await connectDB()
  await Team.findByIdAndDelete(params.id)
  return NextResponse.json({ ok: true })
}
