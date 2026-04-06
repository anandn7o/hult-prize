import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic';
import { connectDB } from '@/lib/db'
import Event from '@/models/Event'
import { requireAdmin } from '@/lib/auth'

export async function PUT(req, { params }) {
  const session = await requireAdmin()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = await req.json()
  await connectDB()
  const event = await Event.findByIdAndUpdate(params.id, body, { new: true })
  return NextResponse.json(event)
}

export async function DELETE(_, { params }) {
  const session = await requireAdmin()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  await connectDB()
  await Event.findByIdAndDelete(params.id)
  return NextResponse.json({ ok: true })
}
