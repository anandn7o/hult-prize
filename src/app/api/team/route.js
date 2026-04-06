import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic';
import { connectDB } from '@/lib/db'
import Team from '@/models/Team'
import { requireAdmin } from '@/lib/auth'

export async function GET() {
  await connectDB()
  const team = await Team.find({}).sort({ order: 1 }).lean()
  return NextResponse.json(team)
}

export async function POST(req) {
  const session = await requireAdmin()
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = await req.json()
  await connectDB()
  const member = await Team.create(body)
  return NextResponse.json(member, { status: 201 })
}
