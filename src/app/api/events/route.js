import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic';
import { connectDB } from '@/lib/db'
import Event from '@/models/Event'
import { requireAdmin } from '@/lib/auth'

export async function GET() {
  await connectDB()
  const events = await Event.find({}).sort({ date: -1 }).lean()
  return NextResponse.json(events)
}

export async function POST(req) {
  const session = await requireAdmin()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = await req.json()
  await connectDB()
  const event = await Event.create(body)
  return NextResponse.json(event, { status: 201 })
}
